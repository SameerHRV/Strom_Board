import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Real-time presence and collaboration
export const updatePresence = mutation({
  args: {
    boardId: v.id("boards"),
    cursor: v.optional(
      v.object({
        x: v.number(),
        y: v.number(),
      }),
    ),
    selection: v.optional(v.array(v.id("boardElements"))),
    viewport: v.optional(
      v.object({
        x: v.number(),
        y: v.number(),
        width: v.number(),
        height: v.number(),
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

    // Check access
    const hasAccess =
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      board.isPublic;

    if (!hasAccess) {
      throw new Error("Access denied");
    }

    // Check if user already has presence record
    const existingPresence = await ctx.db
      .query("presence")
      .withIndex("userId", (q) => q.eq("userId", user._id))
      .first();

    const now = Date.now();

    if (existingPresence) {
      // Update existing presence
      await ctx.db.patch(existingPresence._id, {
        boardId: args.boardId,
        cursor: args.cursor,
        selection: args.selection,
        viewport: args.viewport,
        lastUpdate: now,
      });
    } else {
      // Create new presence record
      await ctx.db.insert("presence", {
        userId: user._id,
        boardId: args.boardId,
        cursor: args.cursor,
        selection: args.selection,
        viewport: args.viewport,
        lastUpdate: now,
      });
    }

    // Update user's last seen
    await ctx.db.patch(user._id, {
      lastSeen: now,
    });

    return { success: true };
  },
});

export const getBoardPresence = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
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

    const board = await ctx.db.get(args.boardId);
    if (!board) {
      return [];
    }

    // Check access
    const hasAccess =
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      board.isPublic;

    if (!hasAccess) {
      return [];
    }

    // Get all presence records for this board (excluding old ones)
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    const presenceRecords = await ctx.db
      .query("presence")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .filter((q) => q.gt(q.field("lastUpdate"), fiveMinutesAgo))
      .collect();

    // Enrich with user information
    const enrichedPresence = await Promise.all(
      presenceRecords.map(async (presence) => {
        const presenceUser = await ctx.db.get(presence.userId);
        return {
          ...presence,
          user: presenceUser
            ? {
                _id: presenceUser._id,
                name: presenceUser.name,
                avatar: presenceUser.avatar,
              }
            : null,
        };
      }),
    );

    return enrichedPresence.filter((p) => p.user !== null);
  },
});

export const removePresence = mutation({
  args: {},
  handler: async (ctx) => {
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

    // Find and remove user's presence records
    const presenceRecords = await ctx.db
      .query("presence")
      .withIndex("userId", (q) => q.eq("userId", user._id))
      .collect();

    for (const presence of presenceRecords) {
      await ctx.db.delete(presence._id);
    }

    return { success: true };
  },
});

// Clean up old presence records (can be called by a cron job)
export const cleanupOldPresence = mutation({
  args: {},
  handler: async (ctx) => {
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;

    const oldPresenceRecords = await ctx.db
      .query("presence")
      .withIndex("lastUpdate")
      .filter((q) => q.lt(q.field("lastUpdate"), fiveMinutesAgo))
      .collect();

    for (const presence of oldPresenceRecords) {
      await ctx.db.delete(presence._id);
    }

    return { deleted: oldPresenceRecords.length };
  },
});

// Real-time element synchronization
export const broadcastElementUpdate = mutation({
  args: {
    boardId: v.id("boards"),
    elementId: v.id("boardElements"),
    action: v.union(
      v.literal("create"),
      v.literal("update"),
      v.literal("delete"),
    ),
    data: v.optional(v.any()),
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

    // This would typically trigger a real-time event
    // For now, we'll just update the presence to indicate activity
    const presenceData = {
      boardId: args.boardId,
      cursor: undefined,
      selection: undefined,
      viewport: undefined,
    };

    // Manual presence update implementation
    const userPresence = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!userPresence) return { success: false };

    const existingPresence = await ctx.db
      .query("presence")
      .withIndex("userId", (q) => q.eq("userId", userPresence._id))
      .first();

    const now = Date.now();
    if (existingPresence) {
      await ctx.db.patch(existingPresence._id, {
        boardId: presenceData.boardId,
        cursor: presenceData.cursor,
        selection: presenceData.selection,
        viewport: presenceData.viewport,
        lastUpdate: now,
      });
    } else {
      await ctx.db.insert("presence", {
        userId: userPresence._id,
        boardId: presenceData.boardId,
        cursor: presenceData.cursor,
        selection: presenceData.selection,
        viewport: presenceData.viewport,
        lastUpdate: now,
      });
    }

    return {
      success: true,
      timestamp: Date.now(),
    };
  },
});

// Get board history for undo/redo functionality
export const getBoardHistory = query({
  args: {
    boardId: v.id("boards"),
    limit: v.optional(v.number()),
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

    // Check access
    const hasAccess =
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      board.isPublic;

    if (!hasAccess) {
      throw new Error("Access denied");
    }

    const history = await ctx.db
      .query("boardHistory")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .order("desc")
      .take(args.limit || 50);

    // Enrich with user information
    const enrichedHistory = await Promise.all(
      history.map(async (record) => {
        const recordUser = await ctx.db.get(record.userId);
        return {
          ...record,
          user: recordUser
            ? {
                _id: recordUser._id,
                name: recordUser.name,
                avatar: recordUser.avatar,
              }
            : null,
        };
      }),
    );

    return enrichedHistory;
  },
});
