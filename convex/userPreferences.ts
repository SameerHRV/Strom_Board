import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// User preferences and settings
export const getUserPreferences = query({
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

    const preferences = await ctx.db
      .query("userPreferences")
      .withIndex("userId", (q) => q.eq("userId", user._id))
      .first();

    if (!preferences) {
      // Return default preferences
      return {
        userId: user._id,
        theme: "light" as const,
        language: "en",
        notifications: {
          email: true,
          push: true,
          mentions: true,
          comments: true,
        },
        shortcuts: {},
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    }

    return preferences;
  },
});

export const updateUserPreferences = mutation({
  args: {
    theme: v.optional(v.union(v.literal("light"), v.literal("dark"), v.literal("auto"))),
    language: v.optional(v.string()),
    notifications: v.optional(
      v.object({
        email: v.boolean(),
        push: v.boolean(),
        mentions: v.boolean(),
        comments: v.boolean(),
      })
    ),
    shortcuts: v.optional(v.record(v.string(), v.string())),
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

    const existingPreferences = await ctx.db
      .query("userPreferences")
      .withIndex("userId", (q) => q.eq("userId", user._id))
      .first();

    const now = Date.now();

    if (existingPreferences) {
      // Update existing preferences
      const updateData: Partial<{
        theme: "light" | "dark" | "auto";
        language: string;
        notifications: {
          email: boolean;
          push: boolean;
          mentions: boolean;
          comments: boolean;
        };
        shortcuts: Record<string, string>;
        updatedAt: number;
      }> = {
        updatedAt: now,
      };

      if (args.theme !== undefined) updateData.theme = args.theme;
      if (args.language !== undefined) updateData.language = args.language;
      if (args.notifications !== undefined) updateData.notifications = args.notifications;
      if (args.shortcuts !== undefined) updateData.shortcuts = args.shortcuts;

      await ctx.db.patch(existingPreferences._id, updateData);
      return await ctx.db.get(existingPreferences._id);
    } else {
      // Create new preferences
      const preferencesId = await ctx.db.insert("userPreferences", {
        userId: user._id,
        theme: args.theme || "light",
        language: args.language || "en",
        notifications: args.notifications || {
          email: true,
          push: true,
          mentions: true,
          comments: true,
        },
        shortcuts: args.shortcuts || {},
        createdAt: now,
        updatedAt: now,
      });

      return await ctx.db.get(preferencesId);
    }
  },
});

export const resetUserPreferences = mutation({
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

    const existingPreferences = await ctx.db
      .query("userPreferences")
      .withIndex("userId", (q) => q.eq("userId", user._id))
      .first();

    const now = Date.now();
    const defaultPreferences = {
      theme: "light" as const,
      language: "en",
      notifications: {
        email: true,
        push: true,
        mentions: true,
        comments: true,
      },
      shortcuts: {},
      updatedAt: now,
    };

    if (existingPreferences) {
      await ctx.db.patch(existingPreferences._id, defaultPreferences);
      return await ctx.db.get(existingPreferences._id);
    } else {
      const preferencesId = await ctx.db.insert("userPreferences", {
        userId: user._id,
        ...defaultPreferences,
        createdAt: now,
      });

      return await ctx.db.get(preferencesId);
    }
  },
});
