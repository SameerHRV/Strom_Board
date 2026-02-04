import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Comment functionality for elements and boards
export const getComments = query({
  args: { 
    boardId: v.id("boards"),
    elementId: v.optional(v.id("boardElements")),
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

    const comments = await ctx.db
      .query("comments")
      .withIndex("boardId", (q) => q.eq("boardId", args.boardId))
      .filter((q) => 
        args.elementId 
          ? q.eq(q.field("elementId"), args.elementId)
          : q.eq(q.field("elementId"), undefined)
      )
      .collect();

    // Enrich with user information and build thread structure
    const enrichedComments = await Promise.all(
      comments.map(async (comment) => {
        const commentUser = await ctx.db.get(comment.userId);
        return {
          ...comment,
          user: commentUser ? {
            _id: commentUser._id,
            name: commentUser.name,
            avatar: commentUser.avatar,
          } : null,
        };
      })
    );

    return enrichedComments.filter(c => c.user !== null);
  },
});

export const addComment = mutation({
  args: {
    boardId: v.id("boards"),
    elementId: v.optional(v.id("boardElements")),
    content: v.string(),
    parentId: v.optional(v.id("comments")),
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

    // Check if user can comment
    const canComment = 
      board.ownerId === user._id ||
      board.collaborators.includes(user._id) ||
      (board.isPublic && board.settings?.allowComments !== false);

    if (!canComment) {
      throw new Error("Access denied");
    }

    // If parentId is provided, verify it exists and belongs to the same board
    if (args.parentId) {
      const parentComment = await ctx.db.get(args.parentId);
      if (!parentComment || parentComment.boardId !== args.boardId) {
        throw new Error("Invalid parent comment");
      }
    }

    const now = Date.now();
    const commentId = await ctx.db.insert("comments", {
      boardId: args.boardId,
      elementId: args.elementId,
      userId: user._id,
      content: args.content,
      parentId: args.parentId,
      isResolved: false,
      createdAt: now,
      updatedAt: now,
    });

    return await ctx.db.get(commentId);
  },
});

export const updateComment = mutation({
  args: {
    commentId: v.id("comments"),
    content: v.string(),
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

    const comment = await ctx.db.get(args.commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    // Only comment author can edit
    if (comment.userId !== user._id) {
      throw new Error("Access denied");
    }

    await ctx.db.patch(args.commentId, {
      content: args.content,
      updatedAt: Date.now(),
    });

    return await ctx.db.get(args.commentId);
  },
});

export const deleteComment = mutation({
  args: { commentId: v.id("comments") },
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

    const comment = await ctx.db.get(args.commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    const board = await ctx.db.get(comment.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Comment author or board owner can delete
    const canDelete = 
      comment.userId === user._id ||
      board.ownerId === user._id;

    if (!canDelete) {
      throw new Error("Access denied");
    }

    // Delete all replies
    const replies = await ctx.db
      .query("comments")
      .withIndex("parentId", (q) => q.eq("parentId", args.commentId))
      .collect();

    for (const reply of replies) {
      await ctx.db.delete(reply._id);
    }

    // Delete the comment
    await ctx.db.delete(args.commentId);
    return comment;
  },
});

export const resolveComment = mutation({
  args: { 
    commentId: v.id("comments"),
    isResolved: v.boolean(),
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

    const comment = await ctx.db.get(args.commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    const board = await ctx.db.get(comment.boardId);
    if (!board) {
      throw new Error("Board not found");
    }

    // Comment author, board owner, or collaborators can resolve
    const canResolve = 
      comment.userId === user._id ||
      board.ownerId === user._id ||
      board.collaborators.includes(user._id);

    if (!canResolve) {
      throw new Error("Access denied");
    }

    await ctx.db.patch(args.commentId, {
      isResolved: args.isResolved,
      updatedAt: Date.now(),
    });

    return await ctx.db.get(args.commentId);
  },
});
