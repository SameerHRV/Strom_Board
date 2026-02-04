// Consolidated types for the real-time whiteboard project

// Board-related types
export interface Board {
  _id: string;
  _creationTime: number;
  title: string;
  description?: string;
  ownerId: string;
  collaborators: string[];
  isPublic: boolean;
  isTemplate: boolean;
  thumbnail?: string;
  settings?: BoardSettings;
  createdAt: number;
  updatedAt: number;
}

export interface BoardSettings {
  allowComments: boolean;
  allowExport: boolean;
  maxCollaborators: number;
  allowAnonymousView?: boolean;
  requireApprovalToJoin?: boolean;
  autoSaveInterval?: number;
}

export interface BoardCreateInput {
  title: string;
  description?: string;
  isPublic?: boolean;
  isTemplate?: boolean;
  settings?: Partial<BoardSettings>;
}

export interface BoardUpdateInput {
  title?: string;
  description?: string;
  isPublic?: boolean;
  thumbnail?: string;
  settings?: Partial<BoardSettings>;
}

export interface BoardListItem {
  _id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  collaborators: string[];
  collaboratorCount: number;
  isPublic: boolean;
  isTemplate: boolean;
  elementCount: number;
  commentCount: number;
  createdAt: number;
  updatedAt: number;
  lastActivity?: number;
}

// User-related types
export interface User {
  _id: string;
  _creationTime: number;
  email: string;
  name?: string;
  avatar?: string;
  clerkId?: string;
  isActive: boolean;
  lastSeen: number;
  createdAt: number;
  updatedAt: number;
}

export interface UserPreferences {
  userId: string;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  notifications: NotificationSettings;
  shortcuts: Record<string, string>;
  createdAt: number;
  updatedAt: number;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  mentions: boolean;
  comments: boolean;
  shares: boolean;
  invites: boolean;
  boardUpdates: boolean;
}

// Element types
export interface BoardElement {
  _id: string;
  _creationTime: number;
  boardId: string;
  type: ElementType;
  position: Position;
  size: Size;
  rotation?: number;
  zIndex: number;
  data: ElementData;
  style?: ElementStyle;
  createdBy: string;
  createdAt: number;
  updatedAt: number;
}

export type ElementType = 
  | 'sticky'
  | 'drawing'
  | 'text'
  | 'shape'
  | 'image'
  | 'arrow'
  | 'line'
  | 'rectangle'
  | 'circle'
  | 'triangle'
  | 'star'
  | 'heart'
  | 'checklist'
  | 'timer'
  | 'vote'
  | 'embed';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ElementStyle {
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: 'normal' | 'bold' | 'light';
  fontStyle?: 'normal' | 'italic';
  textAlign?: 'left' | 'center' | 'right';
  opacity?: number;
  borderRadius?: number;
  shadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
}

export interface ElementData {
  text?: string;
  color?: string;
  paths?: DrawingPath[];
  tool?: 'pen' | 'marker' | 'highlighter';
  content?: string;
  fontSize?: number;
  shapeType?: 'rectangle' | 'circle' | 'triangle' | 'star' | 'heart';
  filled?: boolean;
  src?: string;
  alt?: string;
  naturalWidth?: number;
  naturalHeight?: number;
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  arrowType?: 'arrow' | 'line' | 'curved';
  items?: ChecklistItem[];
  duration?: number;
  startTime?: number;
  isRunning?: boolean;
  question?: string;
  options?: VoteOption[];
  allowMultiple?: boolean;
  url?: string;
  embedType?: 'youtube' | 'vimeo' | 'twitter' | 'figma' | 'codepen';
}

export interface DrawingPath {
  points: Point[];
  color: string;
  width: number;
  tool: 'pen' | 'marker' | 'highlighter';
  smooth: boolean;
}

export interface Point {
  x: number;
  y: number;
  pressure?: number;
  timestamp?: number;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  createdAt: number;
}

export interface VoteOption {
  id: string;
  text: string;
  votes: string[];
  count: number;
}

// Comment types
export interface Comment {
  _id: string;
  _creationTime: number;
  boardId: string;
  elementId?: string;
  userId: string;
  content: string;
  parentId?: string;
  isResolved: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface CommentWithUser extends Comment {
  user: {
    _id: string;
    name?: string;
    avatar?: string;
  };
  replies?: CommentWithUser[];
  replyCount?: number;
  mentions?: string[];
}

export interface CommentCreateInput {
  boardId: string;
  elementId?: string;
  content: string;
  parentId?: string;
}

// Presence types
export interface Presence {
  _id: string;
  _creationTime: number;
  userId: string;
  boardId: string;
  cursor?: CursorPosition;
  selection?: string[];
  viewport?: Viewport;
  lastUpdate: number;
}

export interface PresenceWithUser extends Presence {
  user: {
    _id: string;
    name?: string;
    avatar?: string;
  };
}

export interface CursorPosition {
  x: number;
  y: number;
  timestamp: number;
}

export interface Viewport {
  x: number;
  y: number;
  width: number;
  height: number;
  zoom: number;
}

// History types
export interface BoardHistory {
  _id: string;
  _creationTime: number;
  boardId: string;
  userId: string;
  action: HistoryAction;
  elementId?: string;
  before?: HistorySnapshot;
  after?: HistorySnapshot;
  description: string;
  createdAt: number;
}

export type HistoryAction = 
  | 'create'
  | 'update'
  | 'delete'
  | 'move'
  | 'resize'
  | 'rotate'
  | 'duplicate'
  | 'group'
  | 'ungroup'
  | 'lock'
  | 'unlock'
  | 'reorder'
  | 'import'
  | 'export'
  | 'share'
  | 'comment'
  | 'resolve';

export interface HistorySnapshot {
  element?: {
    type: string;
    position: { x: number; y: number };
    size: { width: number; height: number };
    rotation?: number;
    zIndex: number;
    data: Record<string, unknown>;
    style?: Record<string, unknown>;
  };
  board?: {
    title: string;
    description?: string;
    isPublic: boolean;
    settings?: Record<string, unknown>;
  };
  metadata?: {
    version: number;
    timestamp: number;
    checksum?: string;
  };
}

// Template types
export interface Template {
  _id: string;
  _creationTime: number;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  boardData: TemplateBoardData;
  isPublic: boolean;
  createdBy: string;
  usageCount: number;
  rating: number;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface TemplateWithCreator extends Template {
  creator: {
    _id: string;
    name?: string;
    avatar?: string;
  };
}

export interface TemplateBoardData {
  title: string;
  description?: string;
  elements: TemplateElement[];
  settings?: {
    allowComments: boolean;
    allowExport: boolean;
    maxCollaborators: number;
  };
  thumbnail?: string;
}

export interface TemplateElement {
  type: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  rotation?: number;
  zIndex: number;
  data: Record<string, unknown>;
  style?: Record<string, unknown>;
}

// Attachment types
export interface Attachment {
  _id: string;
  _creationTime: number;
  boardId: string;
  elementId?: string;
  userId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  storageId: string;
  url: string;
  createdAt: number;
}

export interface AttachmentWithUser extends Attachment {
  user: {
    _id: string;
    name?: string;
    avatar?: string;
  };
}

// Invitation types
export interface Invitation {
  _id: string;
  _creationTime: number;
  boardId: string;
  invitedBy: string;
  invitedEmail: string;
  invitedUserId?: string;
  role: CollaborationRole;
  status: InvitationStatus;
  token: string;
  expiresAt: number;
  createdAt: number;
}

export type CollaborationRole = 'owner' | 'editor' | 'viewer';

export type InvitationStatus = 'pending' | 'accepted' | 'declined' | 'expired';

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
  type: 'element_created' | 'element_updated' | 'element_deleted' | 'user_joined' | 'user_left' | 'cursor_moved';
  boardId: string;
  userId: string;
  timestamp: number;
  data?: Record<string, unknown>;
}

// Export/Import types
export interface ExportOptions {
  format: 'png' | 'pdf' | 'json' | 'svg';
  quality?: 'low' | 'medium' | 'high';
  includeElements?: boolean;
  includeComments?: boolean;
  includeHistory?: boolean;
}

export interface ImportOptions {
  format: 'json' | 'figma' | 'miro';
  mergeStrategy?: 'replace' | 'merge' | 'append';
  preserveIds?: boolean;
}

// Theme and UI types
export type Theme = 'light' | 'dark' | 'auto';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh';

export interface UIState {
  sidebarOpen: boolean;
  toolbarPosition: 'top' | 'left' | 'right';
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

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: Date;
  userId?: string;
  boardId?: string;
}
