import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Board element CRUD operations
export const getBoardElements = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check access
    const hasAccess = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      board.isPublic;

    if (!hasAccess) {
      throw new Error("Access denied");
    }

    const elements = await ctx.db
      .query("boardElements")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .collect();

    return elements.sort((a, b) => a.zIndex - b.zIndex);
  },
});

export const createElement = mutation({
  args: {
    boardId: v.id("boards"),
    type: v.union(
      v.literal("sticky"),
      v.literal("drawing"),
      v.literal("text"),
      v.literal("shape"),
      v.literal("image"),
      v.literal("arrow")
    ),
    position: v.object({
      x: v.number(),
      y: v.number(),
    }),
    size: v.object({
      width: v.number(),
      height: v.number(),
    }),
    data: v.any(),
    style: v.optional(
      v.object({
        color: v.string(),
        backgroundColor: v.string(),
        fontSize: v.number(),
        fontFamily: v.string(),
        borderWidth: v.number(),
        borderColor: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user can edit
    const canEdit = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    // Get the highest zIndex for this board
    const elements = await ctx.db
      .query("boardElements")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .collect();

    const maxZIndex = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex)) : 0;

    const now = Date.now();
    const elementId = await ctx.db.insert("boardElements", {
      boardId: args.boardId,
      type: args.type,
      position: args.position,
      size: args.size,
      rotation: undefined,
      zIndex: maxZIndex + 1,
      data: args.data,
      style: args.style,
      createdBy: user._id,
      createdAt: now,
      updatedAt: now,
    });

    // Log the action
    await ctx.db.insert("boardHistory", {
      boardId: args.boardId,
      userId: user._id,
      action: "create",
      elementId: elementId,
      before: null,
      after: args,
      description: `Created ${args.type} element`,
      createdAt: now,
    });

    return await ctx.db.get(elementId);
  },
});

export const updateElement = mutation({
  args: {
    elementId: v.id("boardElements"),
    position: v.optional(v.object({
      x: v.number(),
      y: v.number(),
    })),
    size: v.optional(v.object({
      width: v.number(),
      height: v.number(),
    })),
    rotation: v.optional(v.number()),
    zIndex: v.optional(v.number()),
    data: v.optional(v.any()),
    style: v.optional(
      v.object({
        color: v.string(),
        backgroundColor: v.string(),
        fontSize: v.number(),
        fontFamily: v.string(),
        borderWidth: v.number(),
        borderColor: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const element = await ctx.db.get(args.elementId);
    if (!element) {
      throw new Error("Element not found");
    }

    const board = await ctx.db.get(element.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user can edit
    const canEdit = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    const before = { ...element };
    const updateData: Partial<{
      position: { x: number; y: number };
      size: { width: number; height: number };
      rotation: number;
      zIndex: number;
      data: any;
      style: {
        color: string;
        backgroundColor: string;
        fontSize: number;
        fontFamily: string;
        borderWidth: number;
        borderColor: string;
      };
      updatedAt: number;
    }> = {
      updatedAt: Date.now(),
    };

    if (args.position !== undefined) updateData.position = args.position;
    if (args.size !== undefined) updateData.size = args.size;
    if (args.rotation !== undefined) updateData.rotation = args.rotation;
    if (args.zIndex !== undefined) updateData.zIndex = args.zIndex;
    if (args.data !== undefined) updateData.data = args.data;
    if (args.style !== undefined) updateData.style = args.style;

    await ctx.db.patch(args.elementId, updateData);
    const after = await ctx.db.get(args.elementId);

    // Determine action type
    let action: "update" | "move" | "resize" | "rotate" = "update";
    if (args.position && !args.size && !args.rotation) action = "move";
    else if (args.size && !args.position && !args.rotation) action = "resize";
    else if (args.rotation && !args.position && !args.size) action = "rotate";

    // Log the action
    await ctx.db.insert("boardHistory", {
      boardId: element.boardId,
      userId: user._id,
      action,
      elementId: args.elementId,
      before,
      after,
      description: `Updated ${element.type} element`,
      createdAt: Date.now(),
    });

    return after;
  },
});

export const deleteElement = mutation({
  args: { elementId: v.id("boardElements") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const element = await ctx.db.get(args.elementId);
    if (!element) {
      throw new Error("Element not found");
    }

    const board = await ctx.db.get(element.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user can edit
    const canEdit = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    // Log the action
    await ctx.db.insert("boardHistory", {
      boardId: element.boardId,
      userId: user._id,
      action: "delete",
      elementId: args.elementId,
      before: element,
      after: null,
      description: `Deleted ${element.type} element`,
      createdAt: Date.now(),
    });

    await ctx.db.delete(args.elementId);
    return element;
  },
});

export const duplicateElement = mutation({
  args: { elementId: v.id("boardElements") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const element = await ctx.db.get(args.elementId);
    if (!element) {
      throw new Error("Element not found");
    }

    const board = await ctx.db.get(element.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user can edit
    const canEdit = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    // Get the highest zIndex for this board
    const elements = await ctx.db
      .query("boardElements")
      .withIndex("boardId", (q) => q.eq("boardId", element.boardId))
      .collect();

    const maxZIndex = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex)) : 0;

    const now = Date.now();
    const newElementId = await ctx.db.insert("boardElements", {
      boardId: element.boardId,
      type: element.type,
      position: {
        x: element.position.x + 20,
        y: element.position.y + 20,
      },
      size: { ...element.size },
      rotation: element.rotation,
      zIndex: maxZIndex + 1,
      data: element.data,
      style: element.style,
      createdBy: user._id,
      createdAt: now,
      updatedAt: now,
    });

    // Log the action
    await ctx.db.insert("boardHistory", {
      boardId: element.boardId,
      userId: user._id,
      action: "create",
      elementId: newElementId,
      before: null,
      after: await ctx.db.get(newElementId),
      description: `Duplicated ${element.type} element`,
      createdAt: now,
    });

    return await ctx.db.get(newElementId);
  },
});

export const reorderElements = mutation({
  args: {
    boardId: v.id("boards"),
    elementIds: v.array(v.id("boardElements")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user can edit
    const canEdit = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    // Update zIndex for each element
    const updates = args.elementIds.map(async (elementId, index) => {
      await ctx.db.patch(elementId, {
        zIndex: index + 1,
        updatedAt: Date.now(),
      });
    });

    await Promise.all(updates);

    return { success: true };
  },
});
