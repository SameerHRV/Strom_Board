import { v } from "convex/values";
import { Doc } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";

// Template functionality
export const getTemplates = query({
  args: {
    category: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let query = ctx.db
      .query("templates")
      .withIndex("isPublic", (q) => q.eq("isPublic", true));

    // Apply category filter if provided
    if (args.category) {
      query = query.filter((q) => q.eq(q.field("category"), args.category!));
    }

    const templates = await query.order("desc").take(args.limit || 20);

    // Enrich with creator information
    const enrichedTemplates = await Promise.all(
      templates.map(async (template) => {
        const creator = (await ctx.db.get(
          template.createdBy,
        )) as Doc<"users"> | null;
        if (!creator) return null;

        return {
          ...template,
          creator: {
            _id: creator._id,
            name: creator.name || "Unknown",
            avatar: creator.avatar || null,
          },
        };
      }),
    );

    return enrichedTemplates.filter(
      (t): t is NonNullable<typeof t> => t !== null,
    );
  },
});

export const getTemplateById = query({
  args: { templateId: v.id("templates") },
  handler: async (ctx, args) => {
    const template = await ctx.db.get(args.templateId);
    if (!template) {
      throw new Error("Template not found");
    }

    // Only return public templates or user's own templates
    if (!template.isPublic) {
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        throw new Error("Not authenticated");
      }

      const user = await ctx.db
        .query("users")
        .withIndex("email", (q) => q.eq("email", identity.email!))
        .first();

      if (!user || template.createdBy !== user._id) {
        throw new Error("Access denied");
      }
    }

    // Enrich with creator information
    const creator = await ctx.db.get(template.createdBy);
    return {
      ...template,
      creator: creator
        ? {
            _id: creator._id,
            name: creator.name,
            avatar: creator.avatar,
          }
        : null,
    };
  },
});

export const createTemplate = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    category: v.string(),
    thumbnail: v.string(),
    boardData: v.any(), // Complete board structure
    isPublic: v.boolean(),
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
    const templateId = await ctx.db.insert("templates", {
      name: args.name,
      description: args.description,
      category: args.category,
      thumbnail: args.thumbnail,
      boardData: args.boardData,
      isPublic: args.isPublic,
      createdBy: user._id,
      usageCount: 0,
      createdAt: now,
      updatedAt: now,
    });

    return await ctx.db.get(templateId);
  },
});

export const updateTemplate = mutation({
  args: {
    templateId: v.id("templates"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    thumbnail: v.optional(v.string()),
    boardData: v.optional(v.any()),
    isPublic: v.optional(v.boolean()),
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

    const template = await ctx.db.get(args.templateId);
    if (!template) {
      throw new Error("Template not found");
    }

    // Only template creator can update
    if (template.createdBy !== user._id) {
      throw new Error("Access denied");
    }

    const updateData: Partial<{
      name: string;
      description: string;
      category: string;
      thumbnail: string;
      boardData: any;
      isPublic: boolean;
      updatedAt: number;
    }> = {
      updatedAt: Date.now(),
    };

    if (args.name !== undefined) updateData.name = args.name;
    if (args.description !== undefined)
      updateData.description = args.description;
    if (args.category !== undefined) updateData.category = args.category;
    if (args.thumbnail !== undefined) updateData.thumbnail = args.thumbnail;
    if (args.boardData !== undefined) updateData.boardData = args.boardData;
    if (args.isPublic !== undefined) updateData.isPublic = args.isPublic;

    await ctx.db.patch(args.templateId, updateData);
    return await ctx.db.get(args.templateId);
  },
});

export const deleteTemplate = mutation({
  args: { templateId: v.id("templates") },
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

    const template = await ctx.db.get(args.templateId);
    if (!template) {
      throw new Error("Template not found");
    }

    // Only template creator can delete
    if (template.createdBy !== user._id) {
      throw new Error("Access denied");
    }

    await ctx.db.delete(args.templateId);
    return template;
  },
});

export const useTemplate = mutation({
  args: {
    templateId: v.id("templates"),
    boardTitle: v.string(),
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

    const template = await ctx.db.get(args.templateId);
    if (!template) {
      throw new Error("Template not found");
    }

    // Check if template is accessible
    if (!template.isPublic && template.createdBy !== user._id) {
      throw new Error("Access denied");
    }

    // Create new board from template
    const now = Date.now();
    const boardId = await ctx.db.insert("boards", {
      title: args.boardTitle,
      description: `Created from template: ${template.name}`,
      ownerId: user._id,
      collaborators: [],
      isPublic: false,
      isTemplate: false,
      settings: {
        allowComments: true,
        allowExport: true,
        maxCollaborators: 50,
      },
      createdAt: now,
      updatedAt: now,
    });

    // Create elements from template data
    if (template.boardData && template.boardData.elements) {
      for (const elementData of template.boardData.elements) {
        await ctx.db.insert("boardElements", {
          boardId: boardId,
          type: elementData.type,
          position: elementData.position,
          size: elementData.size,
          rotation: elementData.rotation,
          zIndex: elementData.zIndex,
          data: elementData.data,
          style: elementData.style,
          createdBy: user._id,
          createdAt: now,
          updatedAt: now,
        });
      }
    }

    // Increment template usage count
    await ctx.db.patch(args.templateId, {
      usageCount: template.usageCount + 1,
      updatedAt: now,
    });

    return await ctx.db.get(boardId);
  },
});

export const getTemplateCategories = query({
  args: {},
  handler: async (ctx) => {
    const templates = await ctx.db
      .query("templates")
      .withIndex("isPublic", (q) => q.eq("isPublic", true))
      .collect();

    // Extract unique categories
    const categories = [...new Set(templates.map((t) => t.category))];
    return categories.sort();
  },
});
