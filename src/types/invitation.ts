// Invitation and sharing types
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

export interface InvitationWithDetails extends Invitation {
  board: {
    _id: string;
    title: string;
    description?: string;
    thumbnail?: string;
  };
  inviter: {
    _id: string;
    name?: string;
    avatar?: string;
  };
  invitedUser?: {
    _id: string;
    name?: string;
    avatar?: string;
  };
}

export type CollaborationRole = 'owner' | 'editor' | 'viewer';

export type InvitationStatus = 'pending' | 'accepted' | 'declined' | 'expired';

export interface InvitationCreateInput {
  boardId: string;
  invitedEmail: string;
  role: CollaborationRole;
  message?: string;
  expiresAt?: number;
}

export interface InvitationUpdateInput {
  role?: CollaborationRole;
  status?: InvitationStatus;
  expiresAt?: number;
}

export interface InvitationFilter {
  boardId?: string;
  invitedBy?: string;
  invitedEmail?: string;
  role?: CollaborationRole;
  status?: InvitationStatus;
  dateRange?: {
    start: number;
    end: number;
  };
  isExpired?: boolean;
}

export interface InvitationLink {
  invitationId: string;
  boardId: string;
  token: string;
  url: string;
  role: CollaborationRole;
  expiresAt: number;
  isActive: boolean;
  usageCount: number;
  maxUses?: number;
  createdAt: number;
}

export interface InvitationEmail {
  to: string;
  subject: string;
  template: 'invite' | 'reminder' | 'expired';
  variables: {
    inviterName?: string;
    boardTitle: string;
    boardDescription?: string;
    invitationUrl: string;
    role: string;
    expiresAt?: string;
  };
  sentAt?: number;
  deliveredAt?: number;
  openedAt?: number;
}

export interface InvitationAnalytics {
  totalInvitations: number;
  pendingInvitations: number;
  acceptedInvitations: number;
  declinedInvitations: number;
  expiredInvitations: number;
  acceptanceRate: number;
  averageResponseTime: number;
  invitationsByRole: Record<CollaborationRole, number>;
  recentActivity: Array<{
    date: string;
    sent: number;
    accepted: number;
    declined: number;
  }>;
}

export interface BulkInvitation {
  boardId: string;
  emails: string[];
  role: CollaborationRole;
  message?: string;
  expiresAt?: number;
  dryRun?: boolean;
}

export interface BulkInvitationResult {
  total: number;
  successful: number;
  failed: number;
  errors: Array<{
    email: string;
    error: string;
  }>;
  invitationIds: string[];
}
