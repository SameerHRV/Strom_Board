import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// User authentication and profile management
export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    // Find user by email or clerkId
    let user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user && identity.subject) {
      user = await ctx.db
        .query("users")
        .withIndex("clerkId", (q) => q.eq("clerkId", identity.subject))
        .first();
    }

    return user;
  },
});

export const createUser = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    avatar: v.optional(v.string()),
    clerkId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    // Check if user already exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.email))
      .first();

    if (existingUser) {
      return existingUser;
    }

    const now = Date.now();
    const user = await ctx.db.insert("users", {
      email: args.email,
      name: args.name,
      avatar: args.avatar,
      clerkId: args.clerkId,
      isActive: true,
      lastSeen: now,
      createdAt: now,
      updatedAt: now,
    });

    return await ctx.db.get(user);
  },
});

export const updateUserProfile = mutation({
  args: {
    name: v.optional(v.string()),
    avatar: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    // Find user by email
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const updateData: Partial<{
      name: string;
      avatar: string;
      updatedAt: number;
    }> = {
      updatedAt: Date.now(),
    };

    if (args.name !== undefined) updateData.name = args.name;
    if (args.avatar !== undefined) updateData.avatar = args.avatar;

    await ctx.db.patch(user._id, updateData);
    return await ctx.db.get(user._id);
  },
});

export const updateLastSeen = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return;

    // Find user by email
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email!))
      .first();

    if (user) {
      await ctx.db.patch(user._id, {
        lastSeen: Date.now(),
      });
    }
  },
});

export const getUserById = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  },
});

export const searchUsers = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    const users = await ctx.db
      .query("users")
      .filter((q) =>
        q.or(
          q.eq(q.field("email"), args.query),
          q.and(
            q.neq(q.field("name"), undefined),
            q.eq(q.field("name"), args.query),
          ),
        ),
      )
      .take(10);

    return users;
  },
});
