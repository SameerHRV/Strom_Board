// User preferences and settings types
export interface UserPreferences {
  userId: string;
  theme: Theme;
  language: Language;
  notifications: NotificationSettings;
  shortcuts: KeyboardShortcuts;
  ui: UISettings;
  privacy: PrivacySettings;
  accessibility: AccessibilitySettings;
  createdAt: number;
  updatedAt: number;
}

export type Theme = 'light' | 'dark' | 'auto';

export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh' | 'ko' | 'pt' | 'ru' | 'ar';

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  mentions: boolean;
  comments: boolean;
  shares: boolean;
  invites: boolean;
  boardUpdates: boolean;
  weeklyDigest: boolean;
  marketing: boolean;
}

export interface KeyboardShortcuts {
  'undo': string;
  'redo': string;
  'copy': string;
  'paste': string;
  'delete': string;
  'select-all': string;
  'deselect': string;
  'zoom-in': string;
  'zoom-out': string;
  'zoom-reset': string;
  'pan': string;
  'select-tool': string;
  'sticky-tool': string;
  'text-tool': string;
  'drawing-tool': string;
  'shape-tool': string;
  'arrow-tool': string;
  'comment-tool': string;
  'save': string;
  'export': string;
  'share': string;
  'help': string;
  'settings': string;
  'search': string;
}

export interface UISettings {
  sidebarOpen: boolean;
  sidebarPosition: 'left' | 'right';
  toolbarPosition: 'top' | 'left' | 'right' | 'floating';
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  showRulers: boolean;
  showMinimap: boolean;
  autoSave: boolean;
  autoSaveInterval: number;
  showElementIds: boolean;
  showElementOutlines: boolean;
  defaultZoom: number;
  maxZoom: number;
  minZoom: number;
  animationSpeed: 'slow' | 'normal' | 'fast';
  compactMode: boolean;
  showTooltips: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends';
  showOnlineStatus: boolean;
  showLastSeen: boolean;
  allowDirectMessages: boolean;
  allowInvitations: boolean;
  dataCollection: boolean;
  analyticsSharing: boolean;
  thirdPartyIntegrations: boolean;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  screenReader: boolean;
  keyboardNavigation: boolean;
  focusIndicators: boolean;
  colorBlindMode: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  lineHeight: 'normal' | 'relaxed' | 'loose';
}

export interface PreferencesUpdateInput {
  theme?: Theme;
  language?: Language;
  notifications?: Partial<NotificationSettings>;
  shortcuts?: Partial<KeyboardShortcuts>;
  ui?: Partial<UISettings>;
  privacy?: Partial<PrivacySettings>;
  accessibility?: Partial<AccessibilitySettings>;
}

export interface PreferencesExport {
  userId: string;
  format: 'json' | 'csv';
  include: Array<'theme' | 'language' | 'notifications' | 'shortcuts' | 'ui' | 'privacy' | 'accessibility'>;
  createdAt: number;
}

export interface PreferencesImport {
  userId: string;
  data: Partial<UserPreferences>;
  mergeStrategy: 'replace' | 'merge' | 'skip-existing';
  validateOnly?: boolean;
}

export interface PreferencesTemplate {
  id: string;
  name: string;
  description: string;
  category: 'productivity' | 'accessibility' | 'design' | 'development';
  settings: Partial<UserPreferences>;
  isPublic: boolean;
  createdBy: string;
  usageCount: number;
  rating: number;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface PreferencesValidation {
  isValid: boolean;
  errors: Array<{
    field: string;
    message: string;
    code: string;
  }>;
  warnings: Array<{
    field: string;
    message: string;
    code: string;
  }>;
}
