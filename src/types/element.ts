// Board element types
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
  // Sticky note data
  text?: string;
  color?: string;
  
  // Drawing data
  paths?: DrawingPath[];
  tool?: 'pen' | 'marker' | 'highlighter';
  
  // Text data
  content?: string;
  fontSize?: number;
  
  // Shape data
  shapeType?: 'rectangle' | 'circle' | 'triangle' | 'star' | 'heart';
  filled?: boolean;
  
  // Image data
  src?: string;
  alt?: string;
  naturalWidth?: number;
  naturalHeight?: number;
  
  // Arrow data
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  arrowType?: 'arrow' | 'line' | 'curved';
  
  // Checklist data
  items?: ChecklistItem[];
  
  // Timer data
  duration?: number;
  startTime?: number;
  isRunning?: boolean;
  
  // Vote data
  question?: string;
  options?: VoteOption[];
  allowMultiple?: boolean;
  
  // Embed data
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

export interface ElementCreateInput {
  boardId: string;
  type: ElementType;
  position: Position;
  size: Size;
  rotation?: number;
  data: ElementData;
  style?: ElementStyle;
}

export interface ElementUpdateInput {
  position?: Position;
  size?: Size;
  rotation?: number;
  zIndex?: number;
  data?: Partial<ElementData>;
  style?: Partial<ElementStyle>;
}

export interface ElementSelection {
  elementId: string;
  isSelected: boolean;
  selectionBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface ElementHistory {
  elementId: string;
  action: 'create' | 'update' | 'delete' | 'move' | 'resize' | 'rotate';
  before?: Partial<BoardElement>;
  after?: Partial<BoardElement>;
  userId: string;
  timestamp: number;
}

export interface ElementFilter {
  types?: ElementType[];
  createdBy?: string;
  dateRange?: {
    start: number;
    end: number;
  };
  hasText?: boolean;
  hasImage?: boolean;
  color?: string;
}

export interface ElementSearchResult extends BoardElement {
  relevanceScore: number;
  matchedContent?: string;
}

export interface ElementExport {
  elementId: string;
  format: 'png' | 'svg' | 'json';
  options: {
    includeBackground?: boolean;
    includeStyle?: boolean;
    scale?: number;
  };
  url?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: number;
}
