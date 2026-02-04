// Board history and activity types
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

export interface BoardHistoryWithUser extends BoardHistory {
  user: {
    _id: string;
    name?: string;
    avatar?: string;
  };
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

export interface HistoryFilter {
  boardId?: string;
  userId?: string;
  action?: HistoryAction;
  elementId?: string;
  dateRange?: {
    start: number;
    end: number;
  };
  hasBefore?: boolean;
  hasAfter?: boolean;
}

export interface HistorySession {
  sessionId: string;
  userId: string;
  boardId: string;
  startTime: number;
  endTime?: number;
  actions: BoardHistory[];
  undoStack: BoardHistory[];
  redoStack: BoardHistory[];
}

export interface HistoryExport {
  boardId: string;
  format: 'json' | 'csv' | 'xlsx';
  options: {
    includeUserDetails?: boolean;
    includeSnapshots?: boolean;
    dateRange?: {
      start: number;
      end: number;
    };
    actions?: HistoryAction[];
  };
  url?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: number;
}

export interface HistoryAnalytics {
  totalActions: number;
  actionsByType: Record<HistoryAction, number>;
  actionsByUser: Array<{
    userId: string;
    name?: string;
    actionCount: number;
  }>;
  peakActivityTimes: Array<{
    hour: number;
    count: number;
  }>;
  averageSessionDuration: number;
  mostActiveElements: Array<{
    elementId: string;
    actionCount: number;
  }>;
}

export interface HistoryReplay {
  boardId: string;
  startTime: number;
  endTime: number;
  speed: number; // 1x, 2x, 4x, etc.
  isPlaying: boolean;
  currentTime: number;
  events: BoardHistory[];
}

export interface HistoryDiff {
  elementId: string;
  changes: Array<{
    field: string;
    before: unknown;
    after: unknown;
  }>;
  timestamp: number;
  userId: string;
}
