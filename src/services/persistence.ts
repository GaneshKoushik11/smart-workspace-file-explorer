import { FileNode } from '../types/file';
import { initialData } from '../data/initialData';

const STORAGE_KEY = 'smart-workspace-file-explorer';

export function loadTree(): FileNode[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialData;

  try {
    return JSON.parse(raw) as FileNode[];
  } catch {
    return initialData;
  }
}

export function saveTree(tree: FileNode[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tree));
}
