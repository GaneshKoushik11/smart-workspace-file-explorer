export type NodeType = 'folder' | 'file';
export type FileKind = 'image' | 'video' | 'pdf' | 'other';

export interface FileNode {
  id: string;
  name: string;
  type: NodeType;
  fileType?: FileKind;
  size?: number;
  modifiedAt?: string;
  mimeType?: string;
  url?: string;
  parentId?: string | null;
  children?: FileNode[];
}

export type ViewMode = 'list' | 'grid' | 'graph';
export type SortKey = 'name' | 'size' | 'date';
export type SortOrder = 'asc' | 'desc';
