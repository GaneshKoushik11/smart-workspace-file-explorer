import { FileNode } from '../types/file';
import { detectFileType } from './fileTypes';

interface FileLike extends File {
  webkitRelativePath?: string;
}

export function buildTreeFromUpload(existing: FileNode[], files: FileList, currentFolderId: string | null): FileNode[] {
  const tree = structuredClone(existing) as FileNode[];

  const findFolder = (nodes: FileNode[], id: string | null): FileNode[] | null => {
    if (!id) return nodes;
    for (const node of nodes) {
      if (node.id === id && node.type === 'folder') {
        node.children = node.children || [];
        return node.children;
      }
      if (node.children) {
        const result = findFolder(node.children, id);
        if (result) return result;
      }
    }
    return null;
  };

  const ensureFolderPath = (baseChildren: FileNode[], parts: string[], parentId: string | null): FileNode[] => {
    let children = baseChildren;
    let currentParentId = parentId;

    for (const part of parts) {
      let existingFolder = children.find((item) => item.type === 'folder' && item.name === part);
      if (!existingFolder) {
        existingFolder = {
          id: crypto.randomUUID(),
          name: part,
          type: 'folder',
          parentId: currentParentId,
          modifiedAt: new Date().toISOString(),
          children: []
        };
        children.push(existingFolder);
      }
      existingFolder.children = existingFolder.children || [];
      children = existingFolder.children;
      currentParentId = existingFolder.id;
    }

    return children;
  };

  Array.from(files).forEach((rawFile) => {
    const file = rawFile as FileLike;
    const relativePath = file.webkitRelativePath || file.name;
    const parts = relativePath.split('/').filter(Boolean);
    const fileName = parts.pop() || file.name;
    const folderParts = parts;

    const baseChildren = findFolder(tree, currentFolderId) || tree;
    const targetChildren = folderParts.length ? ensureFolderPath(baseChildren, folderParts, currentFolderId) : baseChildren;

    targetChildren.push({
      id: crypto.randomUUID(),
      name: fileName,
      type: 'file',
      fileType: detectFileType(fileName, file.type),
      mimeType: file.type,
      size: file.size,
      url: URL.createObjectURL(file),
      modifiedAt: new Date().toISOString(),
      parentId: currentFolderId
    });
  });

  return tree;
}
