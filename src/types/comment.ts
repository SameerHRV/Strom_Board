// Comment-related types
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

export interface CommentUpdateInput {
  content: string;
}

export interface CommentThread {
  rootComment: CommentWithUser;
  replies: CommentWithUser[];
  totalReplies: number;
  isResolved: boolean;
  lastActivity: number;
  participants: Array<{
    _id: string;
    name?: string;
    avatar?: string;
  }>;
}

export interface CommentFilter {
  boardId?: string;
  elementId?: string;
  userId?: string;
  isResolved?: boolean;
  hasReplies?: boolean;
  dateRange?: {
    start: number;
    end: number;
  };
  mentions?: string[];
}

export interface CommentSearchResult extends CommentWithUser {
  relevanceScore: number;
  matchedContent?: string;
  context?: {
    before?: string;
    after?: string;
  };
}

export interface CommentNotification {
  commentId: string;
  type: 'mention' | 'reply' | 'resolve' | 'create';
  userId: string;
  boardId: string;
  elementId?: string;
  triggerUserId: string;
  content: string;
  isRead: boolean;
  createdAt: number;
}

export interface CommentAnalytics {
  totalComments: number;
  resolvedComments: number;
  averageResponseTime: number;
  mostActiveUsers: Array<{
    userId: string;
    name?: string;
    commentCount: number;
  }>;
  commentTrends: Array<{
    date: string;
    count: number;
  }>;
}

export interface CommentModeration {
  commentId: string;
  status: 'approved' | 'pending' | 'rejected' | 'flagged';
  reason?: string;
  moderatedBy?: string;
  moderatedAt?: number;
}

export interface CommentReaction {
  commentId: string;
  userId: string;
  type: 'like' | 'dislike' | 'heart' | 'laugh' | 'wow' | 'angry' | 'sad';
  createdAt: number;
}

export interface CommentWithReactions extends CommentWithUser {
  reactions: CommentReaction[];
  userReaction?: CommentReaction;
  reactionCounts: Record<string, number>;
}
