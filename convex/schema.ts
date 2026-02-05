import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import betterAuthSchema from "./betterAuth/schema";

// Board schema for whiteboard instances
export const boards = defineTable({
  title: v.string(),
  description: v.optional(v.string()),
  ownerId: v.id("user"),
  collaborators: v.array(v.id("user")),
  isPublic: v.boolean(),
  isTemplate: v.boolean(),
  isStarred: v.optional(v.boolean()),
  thumbnail: v.optional(v.string()),
  settings: v.optional(
    v.object({
      allowComments: v.boolean(),
      allowExport: v.boolean(),
      maxCollaborators: v.number(),
    }),
  ),
  createdAt: v.number(),
  updatedAt: v.number(),
})
  .index("ownerId", ["ownerId"])
  .index("collaborators", ["collaborators"])
  .index("isPublic", ["isPublic"])
  .index("isTemplate", ["isTemplate"]);

// User starred boards - tracks which users have starred which boards
export const userStars = defineTable({
  userId: v.id("user"),
  boardId: v.id("boards"),
  createdAt: v.number(),
})
  .index("userId", ["userId"])
  .index("boardId", ["boardId"])
  .index("userId_boardId", ["userId", "boardId"]);

// Board elements (sticky notes, drawings, text, etc.)
export const boardElements = defineTable({
  boardId: v.id("boards"),
  type: v.union(
    v.literal("sticky"),
    v.literal("drawing"),
    v.literal("text"),
    v.literal("shape"),
    v.literal("image"),
    v.literal("arrow"),
  ),
  position: v.object({
    x: v.number(),
    y: v.number(),
  }),
  size: v.object({
    width: v.number(),
    height: v.number(),
  }),
  rotation: v.optional(v.number()),
  zIndex: v.number(),
  data: v.any(), // Flexible data structure for different element types
  style: v.optional(
    v.object({
      color: v.string(),
      backgroundColor: v.string(),
      fontSize: v.number(),
      fontFamily: v.string(),
      borderWidth: v.number(),
      borderColor: v.string(),
    }),
  ),
  createdBy: v.id("user"),
  createdAt: v.number(),
  updatedAt: v.number(),
})
  .index("boardId", ["boardId"])
  .index("createdBy", ["createdBy"])
  .index("zIndex", ["zIndex"]);

// Real-time presence tracking for live collaboration
export const presence = defineTable({
  userId: v.id("user"),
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
  lastUpdate: v.number(),
})
  .index("userId", ["userId"])
  .index("boardId", ["boardId"])
  .index("selection", ["selection"])
  .index("lastUpdate", ["lastUpdate"]);

// Comments and annotations on elements
export const comments = defineTable({
  boardId: v.id("boards"),
  elementId: v.optional(v.id("boardElements")),
  userId: v.id("user"),
  content: v.string(),
  parentId: v.optional(v.id("comments")),
  isResolved: v.boolean(),
  createdAt: v.number(),
  updatedAt: v.number(),
})
  .index("boardId", ["boardId"])
  .index("elementId", ["elementId"])
  .index("userId", ["userId"])
  .index("parentId", ["parentId"])
  .index("createdAt", ["createdAt"]);

// Board activity log for version history
export const boardHistory = defineTable({
  boardId: v.id("boards"),
  userId: v.id("user"),
  action: v.union(
    v.literal("create"),
    v.literal("update"),
    v.literal("delete"),
    v.literal("move"),
    v.literal("resize"),
    v.literal("rotate"),
  ),
  elementId: v.optional(v.id("boardElements")),
  before: v.optional(v.any()),
  after: v.optional(v.any()),
  description: v.string(),
  createdAt: v.number(),
})
  .index("boardId", ["boardId"])
  .index("userId", ["userId"])
  .index("elementId", ["elementId"])
  .index("createdAt", ["createdAt"]);

// Board invitations and sharing
export const invitations = defineTable({
  boardId: v.id("boards"),
  invitedBy: v.id("user"),
  invitedEmail: v.string(),
  invitedUserId: v.optional(v.id("user")),
  role: v.union(v.literal("viewer"), v.literal("editor"), v.literal("owner")),
  status: v.union(
    v.literal("pending"),
    v.literal("accepted"),
    v.literal("declined"),
  ),
  token: v.string(),
  expiresAt: v.number(),
  createdAt: v.number(),
})
  .index("boardId", ["boardId"])
  .index("invitedBy", ["invitedBy"])
  .index("invitedEmail", ["invitedEmail"])
  .index("invitedUserId", ["invitedUserId"])
  .index("token", ["token"])
  .index("status", ["status"]);

// File attachments and uploads
export const attachments = defineTable({
  boardId: v.id("boards"),
  elementId: v.optional(v.id("boardElements")),
  userId: v.id("user"),
  fileName: v.string(),
  fileSize: v.number(),
  mimeType: v.string(),
  storageId: v.id("_storage"), // Convex storage reference
  url: v.string(),
  createdAt: v.number(),
})
  .index("boardId", ["boardId"])
  .index("elementId", ["elementId"])
  .index("userId", ["userId"])
  .index("createdAt", ["createdAt"]);

// Board templates
export const templates = defineTable({
  name: v.string(),
  description: v.string(),
  category: v.string(),
  thumbnail: v.string(),
  boardData: v.any(), // Complete board structure
  isPublic: v.boolean(),
  createdBy: v.id("user"),
  usageCount: v.number(),
  createdAt: v.number(),
  updatedAt: v.number(),
})
  .index("category", ["category"])
  .index("isPublic", ["isPublic"])
  .index("createdBy", ["createdBy"])
  .index("usageCount", ["usageCount"]);

// User preferences and settings
export const userPreferences = defineTable({
  userId: v.id("user"),
  theme: v.union(v.literal("light"), v.literal("dark"), v.literal("auto")),
  language: v.string(),
  notifications: v.object({
    email: v.boolean(),
    push: v.boolean(),
    mentions: v.boolean(),
    comments: v.boolean(),
  }),
  shortcuts: v.optional(v.record(v.string(), v.string())),
  createdAt: v.number(),
  updatedAt: v.number(),
}).index("userId", ["userId"]);

// API rate limiting and analytics
export const apiUsage = defineTable({
  userId: v.id("user"),
  endpoint: v.string(),
  method: v.string(),
  statusCode: v.number(),
  responseTime: v.number(),
  timestamp: v.number(),
})
  .index("userId", ["userId"])
  .index("timestamp", ["timestamp"])
  .index("endpoint", ["endpoint"]);

export default defineSchema({
  ...betterAuthSchema.tables,
  boards,
  userStars,
  boardElements,
  presence,
  comments,
  boardHistory,
  invitations,
  attachments,
  templates,
  userPreferences,
  apiUsage,
});
