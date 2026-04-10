import { describe, expect, it } from 'vitest';
import { createFolder, moveNode, removeNode, updateNode } from './fileTree';
import { FileNode } from '../types/file';

const data: FileNode[] = [
  {
    id: '1',
    name: 'Projects',
    type: 'folder',
    children: [
      { id: '2', name: 'README.txt', type: 'file', fileType: 'other' },
      { id: '3', name: 'Designs', type: 'folder', children: [] }
    ]
  }
];

describe('fileTree utils', () => {
  it('renames node', () => {
    const result = updateNode(data, '2', (node) => ({ ...node, name: 'Updated.txt' }));
    expect(result[0].children?.[0].name).toBe('Updated.txt');
  });

  it('removes node', () => {
    const result = removeNode(data, '2');
    expect(result.tree[0].children?.length).toBe(1);
  });

  it('moves node into folder', () => {
    const result = moveNode(data, '2', '3');
    const folder = result[0].children?.find((item) => item.id === '3');
    expect(folder?.children?.[0].id).toBe('2');
  });

  it('creates folder', () => {
    const result = createFolder(data, '1', 'New Folder');
    expect(result[0].children?.some((item) => item.name === 'New Folder')).toBe(true);
  });
});
