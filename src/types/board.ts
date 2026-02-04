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

export interface BoardStats {
  totalElements: number;
  totalComments: number;
  totalCollaborators: number;
  lastActivity: number;
  viewCount?: number;
  exportCount?: number;
}

export interface BoardPermission {
  canView: boolean;
  canEdit: boolean;
  canComment: boolean;
  canShare: boolean;
  canDelete: boolean;
  canManageCollaborators: boolean;
  role: "owner" | "editor" | "viewer";
}

export interface BoardActivity {
  userId: string;
  userName: string;
  userAvatar?: string;
  action: string;
  description: string;
  timestamp: number;
  elementId?: string;
  elementType?: string;
}

export interface BoardSearchResult extends BoardListItem {
  relevanceScore: number;
  matchedFields: string[];
}

export interface BoardExport {
  boardId: string;
  format: "png" | "pdf" | "json" | "svg";
  options: {
    includeElements: boolean;
    includeComments: boolean;
    includeHistory: boolean;
    quality?: "low" | "medium" | "high";
    dimensions?: {
      width: number;
      height: number;
    };
  };
  url?: string;
  status: "pending" | "processing" | "completed" | "failed";
  createdAt: number;
  completedAt?: number;
}

export interface BoardTemplate {
  _id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  boardData: any;
  isPublic: boolean;
  createdBy: string;
  creatorName: string;
  creatorAvatar?: string;
  usageCount: number;
  rating: number;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface BoardCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  templateCount: number;
}

export interface BoardFilter {
  category?: string;
  tags?: string[];
  isPublic?: boolean;
  isTemplate?: boolean;
  createdBy?: string;
  dateRange?: {
    start: number;
    end: number;
  };
  hasElements?: boolean;
  minCollaborators?: number;
  maxCollaborators?: number;
}
