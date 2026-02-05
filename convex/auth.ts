import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get current authenticated user
export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    // Find user by email from Better Auth user table
    const user = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", identity.email!))
      .first();

    return user;
  },
});

// Register a new user in Convex (called after better-auth signup)
export const registerUser = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existingUser = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", args.email))
      .first();

    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, {
        name: args.name,
        ...(args.image ? { image: args.image } : {}),
        updatedAt: Date.now(),
      });
      return await ctx.db.get(existingUser._id);
    }

    // Create new user
    const userId = await ctx.db.insert("user", {
      email: args.email,
      name: args.name,
      emailVerified: false,
      image: args.image || null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      userId: null,
    });

    // Create default user preferences
    await ctx.db.insert("userPreferences", {
      userId: userId,
      theme: "auto",
      language: "en",
      notifications: {
        email: true,
        push: true,
        mentions: true,
        comments: true,
      },
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return await ctx.db.get(userId);
  },
});

// Create user profile (called by Better Auth hooks)
export const createUserProfile = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    // Find user by email
    const user = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", args.email))
      .first();

    if (user) {
      // Update existing user with additional data
      const updateData: Record<string, unknown> = {};
      if (args.name) updateData.name = args.name;
      if (args.image) updateData.image = args.image;

      if (Object.keys(updateData).length > 0) {
        await ctx.db.patch(user._id, updateData);
      }

      return await ctx.db.get(user._id);
    }

    throw new Error("User not found in Better Auth system");
  },
});

export const updateUserProfile = mutation({
  args: {
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    // Find user by email
    const user = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", identity.email!))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    const updateData: Record<string, unknown> = {};
    if (args.name !== undefined) updateData.name = args.name;
    if (args.image !== undefined) updateData.image = args.image;

    if (Object.keys(updateData).length > 0) {
      await ctx.db.patch(user._id, updateData);
    }

    return await ctx.db.get(user._id);
  },
});

export const getUserById = query({
  args: { userId: v.id("user") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  },
});

export const searchUsers = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    // Search by email first
    const emailResults = await ctx.db
      .query("user")
      .withIndex("email_name", (q) => q.eq("email", args.query))
      .take(10);

    // Search by name if we need more results
    const nameResults = await ctx.db
      .query("user")
      .withIndex("name", (q) => q.eq("name", args.query))
      .take(10);

    // Combine and deduplicate results
    const allResults = [...emailResults, ...nameResults];
    const uniqueResults = allResults.filter(
      (user, index, self) =>
        index === self.findIndex((u) => u._id === user._id),
    );

    return uniqueResults.slice(0, 10);
  },
});
