// Import all types from individual type files
export type {
  Board,
  BoardSettings,
  BoardCreateInput,
  BoardUpdateInput,
  BoardListItem,
  BoardStats,
  BoardPermission,
  BoardActivity,
  BoardSearchResult,
  BoardExport,
  BoardTemplate,
  BoardCategory,
  BoardFilter,
} from "./board";

export type {
  User,
  UserProfile,
  UserStats,
  UserPreferences,
  NotificationSettings,
  UserSearchResult,
  UserActivity,
  UserSession,
  UserOnboarding,
  UserLimits,
  UserSubscription,
  UserIntegration,
} from "./user";

export type {
  BoardElement,
  ElementType,
  Position,
  Size,
  ElementStyle,
  ElementData,
  DrawingPath,
  Point,
  ChecklistItem,
  VoteOption,
  ElementCreateInput,
  ElementUpdateInput,
  ElementSelection,
  ElementHistory,
  ElementFilter,
  ElementSearchResult,
  ElementExport,
} from "./element";

export type {
  Comment,
  CommentWithUser,
  CommentCreateInput,
  CommentUpdateInput,
  CommentThread,
  CommentFilter,
  CommentSearchResult,
  CommentNotification,
  CommentAnalytics,
  CommentModeration,
  CommentReaction,
  CommentWithReactions,
} from "./comment";

export type {
  Template,
  TemplateWithCreator,
  TemplateBoardData,
  TemplateElement,
  TemplateCreateInput,
  TemplateUpdateInput,
  TemplateFilter,
  TemplateSearchResult,
  TemplateCategory,
  TemplateRating,
  TemplateUsage,
  TemplateAnalytics,
  TemplateExport,
} from "./template";

export type {
  Presence,
  PresenceWithUser,
  CursorPosition,
  Viewport,
  PresenceUpdate,
  UserPresence,
  PresenceEvent,
  PresenceFilter,
  PresenceStats,
} from "./presence";

export type {
  BoardHistory,
  BoardHistoryWithUser,
  HistoryAction,
  HistorySnapshot,
  HistoryFilter,
  HistorySession,
  HistoryExport,
  HistoryAnalytics,
  HistoryReplay,
  HistoryDiff,
} from "./history";

export type {
  Attachment,
  AttachmentWithUser,
  AttachmentUpload,
  AttachmentCreateInput,
  AttachmentFilter,
  AttachmentPreview,
  AttachmentAnalytics,
  AttachmentExport,
  AttachmentSecurity,
  AttachmentVersion,
} from "./attachment";

export type {
  Invitation,
  InvitationWithDetails,
  CollaborationRole,
  InvitationStatus,
  InvitationCreateInput,
  InvitationUpdateInput,
  InvitationFilter,
  InvitationLink,
  InvitationEmail,
  InvitationAnalytics,
  BulkInvitation,
  BulkInvitationResult,
} from "./invitation";

export type {
  UserPreferences as Preferences,
  Theme,
  Language,
  NotificationSettings as PreferencesNotificationSettings,
  KeyboardShortcuts,
  UISettings,
  PrivacySettings,
  AccessibilitySettings,
  PreferencesUpdateInput,
  PreferencesExport,
  PreferencesImport,
  PreferencesTemplate,
  PreferencesValidation,
} from "./preferences";

// Common utility types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
  cursor?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    hasMore: boolean;
    nextCursor?: string;
    total?: number;
  };
}

// Real-time event types
export interface RealtimeEvent {
  type:
    | "element_created"
    | "element_updated"
    | "element_deleted"
    | "user_joined"
    | "user_left"
    | "cursor_moved";
  boardId: string;
  userId: string;
  timestamp: number;
  data?: Record<string, unknown>;
}

// Export/Import types
export interface ExportOptions {
  format: "png" | "pdf" | "json" | "svg";
  quality?: "low" | "medium" | "high";
  includeElements?: boolean;
  includeComments?: boolean;
  includeHistory?: boolean;
}

export interface ImportOptions {
  format: "json" | "figma" | "miro";
  mergeStrategy?: "replace" | "merge" | "append";
  preserveIds?: boolean;
}

// Search and filter types
export interface SearchFilters {
  query?: string;
  category?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  createdBy?: string;
  isPublic?: boolean;
}

export interface SortOptions {
  field: "createdAt" | "updatedAt" | "title" | "usageCount";
  direction: "asc" | "desc";
}

// Notification types
export interface Notification {
  id: string;
  type: "mention" | "comment" | "share" | "invite" | "update";
  title: string;
  message: string;
  boardId?: string;
  elementId?: string;
  userId: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// Theme and UI types
export type Theme = "light" | "dark" | "auto";
export type Language = "en" | "es" | "fr" | "de" | "ja" | "zh";

export interface UIState {
  sidebarOpen: boolean;
  toolbarPosition: "top" | "left" | "right";
  zoom: number;
  viewport: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  selectedTool: string;
  selectedElements: string[];
}

// Keyboard shortcuts
export interface KeyboardShortcut {
  key: string;
  modifiers: ("ctrl" | "shift" | "alt" | "meta")[];
  action: string;
  description: string;
  category: "navigation" | "editing" | "tools" | "view";
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: Date;
  userId?: string;
  boardId?: string;
}

// Analytics types
export interface AnalyticsEvent {
  event: string;
  properties: Record<string, unknown>;
  userId?: string;
  boardId?: string;
  timestamp: Date;
  sessionId: string;
}

// Integration types
export interface WebhookPayload {
  type: string;
  data: Record<string, unknown>;
  timestamp: Date;
  signature?: string;
}

export interface ExternalIntegration {
  id: string;
  name: string;
  type: "slack" | "discord" | "webhook" | "api";
  config: Record<string, unknown>;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}
