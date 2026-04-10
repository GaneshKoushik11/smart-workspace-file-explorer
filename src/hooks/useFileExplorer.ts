import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fileApi } from '../services/fileApi';
import { FileNode, SortKey, SortOrder, ViewMode } from '../types/file';
import { filterNodes } from '../utils/search';
import { buildTreeFromUpload } from '../utils/upload';
import {
  createFolder,
  findNodeById,
  findParentPath,
  getFolderChildren,
  moveNode,
  removeNode,
  updateNode
} from '../utils/fileTree';
import { sortNodes } from '../utils/sort';

export function useFileExplorer(searchTerm: string) {
  const queryClient = useQueryClient();

  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const query = useQuery({
    queryKey: ['file-tree'],
    queryFn: fileApi.getTree
  });

  const tree = query.data || [];

  const persistMutation = useMutation({
    mutationFn: async (nextTree: FileNode[]) => fileApi.putTree(nextTree),
    onMutate: async (nextTree) => {
      await queryClient.cancelQueries({ queryKey: ['file-tree'] });
      const previous = queryClient.getQueryData<FileNode[]>(['file-tree']);
      queryClient.setQueryData(['file-tree'], nextTree);
      return { previous };
    },
    onError: (_error, _nextTree, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['file-tree'], context.previous);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['file-tree'] });
    }
  });

  const filteredTree = useMemo(() => {
    return filterNodes(tree, searchTerm);
  }, [tree, searchTerm]);

  const currentItems = useMemo(() => {
    const items = getFolderChildren(filteredTree, currentFolderId);
    return sortNodes(items, sortKey, sortOrder);
  }, [filteredTree, currentFolderId, sortKey, sortOrder]);

  const selectedNode = useMemo(() => {
    return findNodeById(tree, selectedNodeId);
  }, [tree, selectedNodeId]);

  const currentFolder = useMemo(() => {
    return findNodeById(tree, currentFolderId);
  }, [tree, currentFolderId]);

  const breadcrumb = useMemo(() => {
    if (!currentFolderId) return [];
    return findParentPath(tree, currentFolderId) || [];
  }, [tree, currentFolderId]);

  const persist = async (nextTree: FileNode[]) => {
    await persistMutation.mutateAsync(nextTree);
  };

  const renameNode = async (id: string, name: string) => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const nextTree = updateNode(tree, id, (node) => ({
      ...node,
      name: trimmedName,
      modifiedAt: new Date().toISOString()
    }));

    await persist(nextTree);
  };

  const deleteNode = async (id: string) => {
    const result = removeNode(tree, id);
    const nextTree = result.tree;

    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }

    if (currentFolderId === id) {
      setCurrentFolderId(null);
    }

    await persist(nextTree);
  };

  const moveItem = async (nodeId: string, destinationFolderId: string | null) => {
    if (nodeId === destinationFolderId) return;

    const nodeToMove = findNodeById(tree, nodeId);
    if (!nodeToMove) return;

    if (nodeToMove.type === 'folder' && destinationFolderId) {
      const destinationNode = findNodeById(tree, destinationFolderId);

      if (!destinationNode || destinationNode.type !== 'folder') return;

      const destinationPath = findParentPath(tree, destinationFolderId) || [];
      const isMovingIntoOwnDescendant = destinationPath.some((item) => item.id === nodeId);

      if (isMovingIntoOwnDescendant) return;
    }

    const nextTree = moveNode(tree, nodeId, destinationFolderId);
    await persist(nextTree);
  };

  const addFolder = async (name: string) => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const nextTree = createFolder(tree, currentFolderId, trimmedName);
    await persist(nextTree);
  };

  const uploadFiles = async (files: FileList) => {
    const nextTree = buildTreeFromUpload(tree, files, currentFolderId);
    await persist(nextTree);
  };

  return {
    tree,
    loading: query.isLoading,
    error: query.error instanceof Error ? query.error.message : null,
    currentFolder,
    currentFolderId,
    setCurrentFolderId,
    selectedNode,
    selectedNodeId,
    setSelectedNodeId,
    viewMode,
    setViewMode,
    sortKey,
    setSortKey,
    sortOrder,
    setSortOrder,
    currentItems,
    breadcrumb,
    renameNode,
    deleteNode,
    moveItem,
    addFolder,
    uploadFiles,
    retry: query.refetch,
    isMutating: persistMutation.isPending
  };
}