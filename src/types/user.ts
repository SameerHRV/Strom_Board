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

export interface UserProfile {
  _id: string;
  name?: string;
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  github?: string;
  twitter?: string;
  linkedin?: string;
}

export interface UserStats {
  totalBoards: number;
  publicBoards: number;
  totalElements: number;
  totalComments: number;
  collaboratorsCount: number;
  joinDate: number;
  lastActive: number;
}

export interface UserPreferences {
  userId: string;
  theme: "light" | "dark" | "auto";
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

export interface UserSearchResult {
  _id: string;
  name?: string;
  email: string;
  avatar?: string;
  isActive: boolean;
  lastSeen: number;
  relevanceScore: number;
}

export interface UserActivity {
  userId: string;
  action: string;
  boardId?: string;
  elementId?: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export interface UserSession {
  userId: string;
  sessionId: string;
  startTime: number;
  lastActivity: number;
  ipAddress?: string;
  userAgent?: string;
  isActive: boolean;
}

export interface UserOnboarding {
  userId: string;
  step: number;
  completedSteps: string[];
  isCompleted: boolean;
  startedAt: number;
  completedAt?: number;
}

export interface UserLimits {
  maxBoards: number;
  maxElementsPerBoard: number;
  maxCollaboratorsPerBoard: number;
  maxFileSize: number;
  maxStorageSize: number;
  exportLimit: {
    daily: number;
    monthly: number;
  };
}

export interface UserSubscription {
  userId: string;
  plan: "free" | "pro" | "enterprise";
  status: "active" | "canceled" | "past_due" | "unpaid";
  currentPeriodStart: number;
  currentPeriodEnd: number;
  cancelAtPeriodEnd: boolean;
  limits: UserLimits;
  features: string[];
}

export interface UserIntegration {
  userId: string;
  service: "slack" | "discord" | "github" | "figma";
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  scopes: string[];
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}
