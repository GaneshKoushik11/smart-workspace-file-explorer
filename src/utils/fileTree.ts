import { FileNode } from '../types/file';

export function findNodeById(nodes: FileNode[], id: string | null): FileNode | null {
  if (!id) return null;
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const match = findNodeById(node.children, id);
      if (match) return match;
    }
  }
  return null;
}

export function findParentPath(nodes: FileNode[], id: string, trail: FileNode[] = []): FileNode[] | null {
  for (const node of nodes) {
    const nextTrail = [...trail, node];
    if (node.id === id) return nextTrail;
    if (node.children) {
      const found = findParentPath(node.children, id, nextTrail);
      if (found) return found;
    }
  }
  return null;
}

export function getFolderChildren(nodes: FileNode[], folderId: string | null): FileNode[] {
  if (!folderId) return nodes;
  const folder = findNodeById(nodes, folderId);
  return folder?.children || [];
}

export function updateNode(nodes: FileNode[], id: string, updater: (node: FileNode) => FileNode): FileNode[] {
  return nodes.map((node) => {
    if (node.id === id) return updater(node);
    if (node.children) {
      return { ...node, children: updateNode(node.children, id, updater) };
    }
    return node;
  });
}

export function removeNode(nodes: FileNode[], id: string): { tree: FileNode[]; removed?: FileNode } {
  let removed: FileNode | undefined;

  const tree = nodes
    .filter((node) => {
      if (node.id === id) {
        removed = node;
        return false;
      }
      return true;
    })
    .map((node) => {
      if (!node.children) return node;
      const result = removeNode(node.children, id);
      if (result.removed) removed = result.removed;
      return { ...node, children: result.tree };
    });

  return { tree, removed };
}

export function insertIntoFolder(nodes: FileNode[], folderId: string | null, item: FileNode): FileNode[] {
  if (!folderId) return [...nodes, item];

  return nodes.map((node) => {
    if (node.id === folderId && node.type === 'folder') {
      return {
        ...node,
        children: [...(node.children || []), { ...item, parentId: folderId }]
      };
    }

    if (node.children) {
      return { ...node, children: insertIntoFolder(node.children, folderId, item) };
    }

    return node;
  });
}

export function moveNode(nodes: FileNode[], nodeId: string, destinationFolderId: string | null): FileNode[] {
  const destinationFolder = destinationFolderId ? findNodeById(nodes, destinationFolderId) : null;
  if (destinationFolderId && destinationFolder?.type !== 'folder') return nodes;
  if (nodeId === destinationFolderId) return nodes;

  const { tree, removed } = removeNode(nodes, nodeId);
  if (!removed) return nodes;

  return insertIntoFolder(tree, destinationFolderId, { ...removed, parentId: destinationFolderId });
}

export function createFolder(nodes: FileNode[], parentId: string | null, name: string): FileNode[] {
  const folder: FileNode = {
    id: crypto.randomUUID(),
    name,
    type: 'folder',
    parentId,
    children: [],
    modifiedAt: new Date().toISOString()
  };

  return insertIntoFolder(nodes, parentId, folder);
}

export function flattenTree(
  nodes: FileNode[],
  parentId: string | null = null,
  depth = 0,
  acc: Array<{ id: string; name: string; type: string; parentId: string | null; depth: number }> = []
) {
  for (const node of nodes) {
    acc.push({ id: node.id, name: node.name, type: node.type, parentId, depth });
    if (node.children) flattenTree(node.children, node.id, depth + 1, acc);
  }
  return acc;
}
