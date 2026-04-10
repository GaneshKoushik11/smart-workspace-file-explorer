import { FileNode } from '../types/file';

export function filterNodes(nodes: FileNode[], term: string): FileNode[] {
  const q = term.trim().toLowerCase();
  if (!q) return nodes;

  return nodes
    .filter((node) => {
      const selfMatch = node.name.toLowerCase().includes(q);
      const childMatches = node.children ? filterNodes(node.children, term) : [];
      return selfMatch || childMatches.length > 0;
    })
    .map((node) => ({
      ...node,
      children: node.children ? filterNodes(node.children, term) : node.children
    }));
}
