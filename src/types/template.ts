// Template-related types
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

export interface TemplateCreateInput {
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  boardData: TemplateBoardData;
  isPublic: boolean;
  tags?: string[];
}

export interface TemplateUpdateInput {
  name?: string;
  description?: string;
  category?: string;
  thumbnail?: string;
  boardData?: TemplateBoardData;
  isPublic?: boolean;
  tags?: string[];
}

export interface TemplateFilter {
  category?: string;
  tags?: string[];
  isPublic?: boolean;
  createdBy?: string;
  minRating?: number;
  minUsageCount?: number;
  dateRange?: {
    start: number;
    end: number;
  };
}

export interface TemplateSearchResult extends TemplateWithCreator {
  relevanceScore: number;
  matchedFields: string[];
  excerpt?: string;
}

export interface TemplateCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  templateCount: number;
  isPopular: boolean;
}

export interface TemplateRating {
  templateId: string;
  userId: string;
  rating: number;
  review?: string;
  createdAt: number;
  updatedAt: number;
}

export interface TemplateUsage {
  templateId: string;
  userId: string;
  boardId: string;
  usedAt: number;
}

export interface TemplateAnalytics {
  totalTemplates: number;
  publicTemplates: number;
  totalUsage: number;
  averageRating: number;
  topCategories: Array<{
    category: string;
    count: number;
  }>;
  recentUsage: Array<{
    date: string;
    count: number;
  }>;
}

export interface TemplateExport {
  templateId: string;
  format: 'json' | 'figma' | 'miro';
  options: {
    includeElements?: boolean;
    includeSettings?: boolean;
    includeComments?: boolean;
  };
  url?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: number;
}
