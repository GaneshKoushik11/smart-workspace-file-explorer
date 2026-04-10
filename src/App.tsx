import {
  Box,
  Container,
  Grid,
  GridItem,
  Heading,
  Input,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack
} from '@chakra-ui/react';
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useMemo, useRef, useState } from 'react';
import { BreadcrumbsNav } from './components/BreadcrumbsNav';
import { CreateFolderDialog } from './components/CreateFolderDialog';
import { DeleteDialog } from './components/DeleteDialog';
import { DraggableFileList } from './components/DraggableFileList';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { FileGrid } from './components/FileGrid';
import { FilePreviewPanel } from './components/FilePreviewPanel';
import { FolderTree } from './components/FolderTree';
import { GraphView } from './components/GraphView';
import { LoadingState } from './components/LoadingState';
import { RenameDialog } from './components/RenameDialog';
import { Toolbar } from './components/Toolbar';
import { useDebounce } from './hooks/useDebounce';
import { useFileExplorer } from './hooks/useFileExplorer';
import { FileNode } from './types/file';
import { downloadJson } from './utils/exportJson';
import { getFolderChildren } from './utils/fileTree';

export default function App() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const explorer = useFileExplorer(debouncedSearch);

  const toast = useToast();
  const renameDialog = useDisclosure();
  const deleteDialog = useDisclosure();
  const createFolderDialog = useDisclosure();

  const [activeNode, setActiveNode] = useState<FileNode | null>(null);

  const uploadRef = useRef<HTMLInputElement>(null);
  const folderUploadRef = useRef<HTMLInputElement>(null);

  const headingColor = useColorModeValue('gray.800', 'whiteAlpha.900');
  const panelBg = useColorModeValue('white', 'gray.800');
  const panelBorder = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }
    })
  );

  const currentExportData = useMemo(
    () =>
      explorer.currentFolderId
        ? getFolderChildren(explorer.tree, explorer.currentFolderId)
        : explorer.tree,
    [explorer.tree, explorer.currentFolderId]
  );

  const handleDragEnd = (event: DragEndEvent) => {
  const activeId = String(event.active.id);
  const overId = event.over?.id ? String(event.over.id) : undefined;
  const overType = event.over?.data?.current?.type;

  if (!overId || activeId === overId) return;
  if (overId !== '__root__' && overType !== 'folder') return;

  const targetFolderId = overId === '__root__' ? null : overId;

  void explorer.moveItem(activeId, targetFolderId)
    .then(() => {
      toast({
        title: 'Item moved',
        status: 'success'
      });
    })
    .catch(() => {
      toast({
        title: 'Move failed',
        status: 'error'
      });
    });
};

  const handleUploadFiles = (files: FileList | null, successTitle: string, errorTitle: string) => {
    if (!files) return;

    void explorer
      .uploadFiles(files)
      .then(() => {
        toast({
          title: successTitle,
          status: 'success'
        });
      })
      .catch(() => {
        toast({
          title: errorTitle,
          status: 'error'
        });
      });
  };

  const handleRename = (node: FileNode) => {
    setActiveNode(node);
    renameDialog.onOpen();
  };

  const handleDelete = (node: FileNode) => {
    setActiveNode(node);
    deleteDialog.onOpen();
  };

  if (explorer.loading) return <LoadingState />;
  if (explorer.error) {
    return <ErrorState message={explorer.error} onRetry={() => void explorer.retry()} />;
  }

  return (
    <Box minH="100vh" bg="appBg" transition="background-color 0.2s ease">
      <Container maxW="100%" py="6">
        <VStack align="stretch" spacing="4">
          <Heading size="lg" color={headingColor}>
            Smart Workspace File Explorer
          </Heading>

          <Toolbar
            search={search}
            setSearch={setSearch}
            viewMode={explorer.viewMode}
            setViewMode={explorer.setViewMode}
            sortKey={explorer.sortKey}
            setSortKey={explorer.setSortKey}
            sortOrder={explorer.sortOrder}
            setSortOrder={explorer.setSortOrder}
            onExport={() => downloadJson('folder-export.json', currentExportData)}
            onOpenUpload={() => uploadRef.current?.click()}
            onOpenFolderUpload={() => folderUploadRef.current?.click()}
            onCreateFolder={createFolderDialog.onOpen}
          />

          <BreadcrumbsNav
            breadcrumb={explorer.breadcrumb}
            onNavigate={explorer.setCurrentFolderId}
          />

          <Input
            ref={uploadRef}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              handleUploadFiles(e.target.files, 'Files uploaded', 'Upload failed');
              e.target.value = '';
            }}
          />

          <Input
            ref={folderUploadRef}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              handleUploadFiles(e.target.files, 'Folder uploaded', 'Folder upload failed');
              e.target.value = '';
            }}
            {...({ webkitdirectory: 'true', directory: 'true' } as unknown as Record<string, string>)}
          />

          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <Grid templateColumns={{ base: '1fr', lg: '280px 1fr 340px' }} gap="4">
              <GridItem>
                <Box
                  borderWidth="1px"
                  borderColor={panelBorder}
                  bg={panelBg}
                  borderRadius="xl"
                  p="4"
                  h="full"
                >
                  <FolderTree
                    nodes={explorer.tree}
                    currentFolderId={explorer.currentFolderId}
                    onSelectFolder={explorer.setCurrentFolderId}
                  />
                </Box>
              </GridItem>

              <GridItem>
                {explorer.currentItems.length === 0 ? (
                  <EmptyState />
                ) : explorer.viewMode === 'list' ? (
                  <DraggableFileList
                    items={explorer.currentItems}
                    onOpenFolder={explorer.setCurrentFolderId}
                    onSelect={explorer.setSelectedNodeId}
                    onRename={handleRename}
                    onDelete={handleDelete}
                  />
                ) : explorer.viewMode === 'grid' ? (
                  <FileGrid
                    items={explorer.currentItems}
                    onOpenFolder={explorer.setCurrentFolderId}
                    onSelect={explorer.setSelectedNodeId}
                    onRename={handleRename}
                    onDelete={handleDelete}
                  />
                ) : (
                  <GraphView nodes={explorer.tree} />
                )}
              </GridItem>

              <GridItem>
                <FilePreviewPanel node={explorer.selectedNode} />
              </GridItem>
            </Grid>
          </DndContext>
        </VStack>

        <RenameDialog
          node={activeNode}
          isOpen={renameDialog.isOpen}
          onClose={renameDialog.onClose}
          onSave={(name) => {
            if (!activeNode || !name.trim()) return;

            void explorer
              .renameNode(activeNode.id, name.trim())
              .then(() => {
                toast({
                  title: 'Renamed successfully',
                  status: 'success'
                });
              })
              .catch(() => {
                toast({
                  title: 'Rename failed',
                  status: 'error'
                });
              });

            renameDialog.onClose();
          }}
        />

        <DeleteDialog
          node={activeNode}
          isOpen={deleteDialog.isOpen}
          onClose={deleteDialog.onClose}
          onConfirm={() => {
            if (!activeNode) return;

            void explorer
              .deleteNode(activeNode.id)
              .then(() => {
                toast({
                  title: 'Deleted successfully',
                  status: 'success'
                });
              })
              .catch(() => {
                toast({
                  title: 'Delete failed',
                  status: 'error'
                });
              });

            deleteDialog.onClose();
          }}
        />

        <CreateFolderDialog
          isOpen={createFolderDialog.isOpen}
          onClose={createFolderDialog.onClose}
          onSave={(name) => {
            if (!name.trim()) return;

            void explorer
              .addFolder(name.trim())
              .then(() => {
                toast({
                  title: 'Folder created',
                  status: 'success'
                });
              })
              .catch(() => {
                toast({
                  title: 'Folder creation failed',
                  status: 'error'
                });
              });

            createFolderDialog.onClose();
          }}
        />
      </Container>
    </Box>
  );
}