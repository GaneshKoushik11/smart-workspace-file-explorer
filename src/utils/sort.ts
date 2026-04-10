import { FileNode, SortKey, SortOrder } from '../types/file';

export function sortNodes(nodes: FileNode[], key: SortKey, order: SortOrder): FileNode[] {
  const sorted = [...nodes].sort((a, b) => {
    const direction = order === 'asc' ? 1 : -1;

    if (a.type !== b.type) {
      return a.type === 'folder' ? -1 : 1;
    }

    if (key === 'name') return a.name.localeCompare(b.name) * direction;
    if (key === 'size') return ((a.size || 0) - (b.size || 0)) * direction;
    return ((new Date(a.modifiedAt || 0).getTime()) - (new Date(b.modifiedAt || 0).getTime())) * direction;
  });

  return sorted;
}
