// Real-time presence types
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

export interface PresenceUpdate {
  userId: string;
  boardId: string;
  cursor?: CursorPosition;
  selection?: string[];
  viewport?: Viewport;
  timestamp: number;
}

export interface UserPresence {
  userId: string;
  boardId: string;
  isActive: boolean;
  lastSeen: number;
  currentElement?: string;
  isTyping?: boolean;
  cursor?: CursorPosition;
  selection?: string[];
  viewport?: Viewport;
}

export interface PresenceEvent {
  type: 'user_joined' | 'user_left' | 'cursor_moved' | 'selection_changed' | 'viewport_changed';
  userId: string;
  boardId: string;
  timestamp: number;
  data?: {
    cursor?: CursorPosition;
    selection?: string[];
    viewport?: Viewport;
  };
}

export interface PresenceFilter {
  boardId?: string;
  userId?: string;
  isActive?: boolean;
  lastSeenSince?: number;
  hasCursor?: boolean;
  hasSelection?: boolean;
}

export interface PresenceStats {
  totalActiveUsers: number;
  activeUsersByBoard: Record<string, number>;
  averageSessionDuration: number;
  peakUsageTime: {
    hour: number;
    count: number;
  };
}
