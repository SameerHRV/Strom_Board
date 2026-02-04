// File attachment types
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

export interface AttachmentUpload {
  file: File;
  boardId: string;
  elementId?: string;
  onProgress?: (progress: number) => void;
  onComplete?: (attachment: Attachment) => void;
  onError?: (error: Error) => void;
}

export interface AttachmentCreateInput {
  boardId: string;
  elementId?: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  storageId: string;
  url: string;
}

export interface AttachmentFilter {
  boardId?: string;
  elementId?: string;
  userId?: string;
  mimeType?: string;
  dateRange?: {
    start: number;
    end: number;
  };
  minSize?: number;
  maxSize?: number;
}

export interface AttachmentPreview {
  attachmentId: string;
  type: 'image' | 'video' | 'audio' | 'document' | 'archive' | 'unknown';
  thumbnail?: string;
  duration?: number;
  dimensions?: {
    width: number;
    height: number;
  };
  metadata?: Record<string, unknown>;
}

export interface AttachmentAnalytics {
  totalAttachments: number;
  totalSize: number;
  averageSize: number;
  types: Record<string, number>;
  topUsers: Array<{
    userId: string;
    name?: string;
    uploadCount: number;
    totalSize: number;
  }>;
  recentUploads: Array<{
    date: string;
    count: number;
    size: number;
  }>;
}

export interface AttachmentExport {
  attachmentId: string;
  format: 'original' | 'thumbnail' | 'base64';
  options?: {
    quality?: number;
    maxWidth?: number;
    maxHeight?: number;
  };
  url?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: number;
}

export interface AttachmentSecurity {
  attachmentId: string;
  isScanned: boolean;
  scanResult: 'clean' | 'malicious' | 'suspicious' | 'error';
  scannedAt?: number;
  scanProvider?: string;
  threatDetails?: string;
}

export interface AttachmentVersion {
  attachmentId: string;
  version: number;
  fileName: string;
  fileSize: number;
  mimeType: string;
  storageId: string;
  url: string;
  uploadedBy: string;
  uploadedAt: number;
  changeDescription?: string;
}
