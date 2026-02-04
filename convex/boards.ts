import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Board CRUD operations
export const getBoard = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Check if user has access
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const hasAccess =
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      board.isPublic;

    if (!hasAccess) {
      throw new Error("Access denied");
    }

    return board;
  },
});

export const getUserBoards = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      return [];
    }

    // Get boards where user is owner
    const ownedBoards = await ctx.db
      .query("boards")
      .withIndex("ownerId", (q) => q.eq("ownerId", user._id))
      .collect();

    // Get boards where user is collaborator
    const collaboratedBoards = await ctx.db
      .query("boards")
      .filter((q) =>
        q.and(
          q.neq(q.field("collaborators"), undefined),
          q.eq(q.field("collaborators"), [user._id]),
        ),
      )
      .collect();

    // Get public boards
    const publicBoards = await ctx.db
      .query("boards")
      .withIndex("isPublic", (q) => q.eq("isPublic", true))
      .collect();

    // Combine and deduplicate
    const allBoards = [...ownedBoards, ...collaboratedBoards, ...publicBoards];
    const uniqueBoards = allBoards.filter(
      (board, index, self) =>
        index === self.findIndex((b) => b._id === board._id),
    );

    return uniqueBoards.sort((a, b) => b.updatedAt - a.updatedAt);
  },
});

export const createBoard = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    isPublic: v.boolean(),
    isTemplate: v.boolean(),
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

    const now = Date.now();
    const boardId = await ctx.db.insert("boards", {
      title: args.title,
      description: args.description,
      ownerId: user._id,
      collaborators: [],
      isPublic: args.isPublic,
      isTemplate: args.isTemplate,
      settings: {
        allowComments: true,
        allowExport: true,
        maxCollaborators: 50,
      },
      createdAt: now,
      updatedAt: now,
    });

    return await ctx.db.get(boardId);
  },
});

export const updateBoard = mutation({
  args: {
    boardId: v.id("boards"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    isPublic: v.optional(v.boolean()),
    thumbnail: v.optional(v.string()),
    settings: v.optional(
      v.object({
        allowComments: v.boolean(),
        allowExport: v.boolean(),
        maxCollaborators: v.number(),
      }),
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
      board.ownerId === user._id || board.collaborators.includes(user._id);

    if (!canEdit) {
      throw new Error("Access denied");
    }

    const updateData: Partial<{
      title: string;
      description: string;
      isPublic: boolean;
      thumbnail: string;
      settings: {
        allowComments: boolean;
        allowExport: boolean;
        maxCollaborators: number;
      };
      updatedAt: number;
    }> = {
      updatedAt: Date.now(),
    };

    if (args.title !== undefined) updateData.title = args.title;
    if (args.description !== undefined)
      updateData.description = args.description;
    if (args.isPublic !== undefined) updateData.isPublic = args.isPublic;
    if (args.thumbnail !== undefined) updateData.thumbnail = args.thumbnail;
    if (args.settings !== undefined) updateData.settings = args.settings;

    await ctx.db.patch(args.boardId, updateData);
    return await ctx.db.get(args.boardId);
  },
});

export const deleteBoard = mutation({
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

    // Only owner can delete
    if (board.ownerId !== user._id) {
      throw new Error("Access denied");
    }

    // Delete all elements in the board
    const elements = await ctx.db
      .query("boardElements")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .collect();

    for (const element of elements) {
      await ctx.db.delete(element._id);
    }

    // Delete the board
    await ctx.db.delete(args.boardId);
  },
});

export const addCollaborator = mutation({
  args: {
    boardId: v.id("boards"),
    email: v.string(),
    role: v.union(v.literal("viewer"), v.literal("editor")),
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

    // Only owner can add collaborators
    if (board.ownerId !== user._id) {
      throw new Error("Access denied");
    }

    const collaboratorUser = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.email))
      .first();

    if (!collaboratorUser) {
      throw new Error("Collaborator not found");
    }

    if (board.collaborators.includes(collaboratorUser._id)) {
      throw new Error("User is already a collaborator");
    }

    await ctx.db.patch(args.boardId, {
      collaborators: [...board.collaborators, collaboratorUser._id],
      updatedAt: Date.now(),
    });

    return await ctx.db.get(args.boardId);
  },
});

export const removeCollaborator = mutation({
  args: {
    boardId: v.id("boards"),
    userId: v.id("users"),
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

    // Owner can remove anyone, collaborators can remove themselves
    const canRemove = board.ownerId === user._id || args.userId === user._id;

    if (!canRemove) {
      throw new Error("Access denied");
    }

    await ctx.db.patch(args.boardId, {
      collaborators: board.collaborators.filter((id) => id !== args.userId),
      updatedAt: Date.now(),
    });

    return await ctx.db.get(args.boardId);
  },
});
