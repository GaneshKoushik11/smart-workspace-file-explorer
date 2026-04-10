import {
  Box,
  HStack,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue
} from '@chakra-ui/react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { FiFile, FiFolder, FiMoreVertical, FiMove } from 'react-icons/fi';
import { FileNode } from '../types/file';

function formatBytes(bytes?: number) {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function RootGridDropZone() {
  const overBg = useColorModeValue('purple.50', 'whiteAlpha.200');
  const borderColor = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');
  const textColor = useColorModeValue('gray.500', 'gray.300');
  const { setNodeRef, isOver } = useDroppable({
    id: '__root__',
    data: { type: 'root' }
  });

  return (
    <Box
      ref={setNodeRef}
      borderWidth="1px"
      borderStyle="dashed"
      borderColor={borderColor}
      borderRadius="xl"
      px="4"
      py="4"
      bg={isOver ? overBg : 'transparent'}
      color={textColor}
      fontSize="sm"
      transition="background-color 0.2s ease, border-color 0.2s ease"
    >
      Drop here to move to Root
    </Box>
  );
}

function DraggableGridCard({
  item,
  onOpenFolder,
  onSelect,
  onRename,
  onDelete
}: {
  item: FileNode;
  onOpenFolder: (id: string) => void;
  onSelect: (id: string) => void;
  onRename: (node: FileNode) => void;
  onDelete: (node: FileNode) => void;
}) {
  const hoverBg = useColorModeValue('white', 'gray.800');
  const overBg = useColorModeValue('purple.50', 'whiteAlpha.200');
  const borderColor = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');
  const mutedText = useColorModeValue('gray.500', 'gray.300');

  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    transform,
    isDragging
  } = useDraggable({
    id: item.id,
    data: {
      type: item.type
    }
  });

  const {
    setNodeRef: setDropRef,
    isOver
  } = useDroppable({
    id: item.id,
    disabled: item.type !== 'folder',
    data: {
      type: item.type
    }
  });

  return (
    <VStack
      ref={(node) => {
        setDragRef(node);
        setDropRef(node);
      }}
      align="start"
      spacing="3"
      p="4"
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="xl"
      bg={isOver ? overBg : hoverBg}
      cursor="pointer"
      style={{
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.45 : 1
      }}
      transition="transform 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, opacity 0.22s ease"
      _hover={{ shadow: 'md', transform: 'translateY(-3px)' }}
      onDoubleClick={() => {
        if (item.type === 'folder') onOpenFolder(item.id);
        else onSelect(item.id);
      }}
      onClick={() => onSelect(item.id)}
      w="100%"
    >
      <HStack justify="space-between" w="full" align="start">
        <HStack spacing="3" minW="0" flex="1">
          <IconButton
            aria-label={`Drag ${item.name}`}
            icon={<FiMove />}
            variant="ghost"
            size="sm"
            cursor="grab"
            {...listeners}
            {...attributes}
            onClick={(e) => e.stopPropagation()}
          />
          <Icon as={item.type === 'folder' ? FiFolder : FiFile} boxSize="5" />
        </HStack>

        <Menu>
          <MenuButton
            as={IconButton}
            aria-label="Actions"
            icon={<FiMoreVertical />}
            variant="ghost"
            size="sm"
            onClick={(e) => e.stopPropagation()}
          />
          <MenuList>
            <MenuItem onClick={() => onRename(item)}>Rename</MenuItem>
            <MenuItem onClick={() => onDelete(item)}>Delete</MenuItem>
          </MenuList>
        </Menu>
      </HStack>

      <Text fontWeight="semibold" noOfLines={1} w="full">
        {item.name}
      </Text>

      <Text fontSize="sm" color={mutedText}>
        {item.fileType || item.type}
      </Text>

      <Text fontSize="sm" color={mutedText}>
        {formatBytes(item.size)}
      </Text>

      <Text fontSize="xs" color={mutedText} noOfLines={1} w="full">
        {item.modifiedAt ? new Date(item.modifiedAt).toLocaleString() : '—'}
      </Text>
    </VStack>
  );
}

export function FileGrid({
  items,
  onOpenFolder,
  onSelect,
  onRename,
  onDelete
}: {
  items: FileNode[];
  onOpenFolder: (id: string) => void;
  onSelect: (id: string) => void;
  onRename: (node: FileNode) => void;
  onDelete: (node: FileNode) => void;
}) {
  return (
    <VStack align="stretch" spacing="4">
      <RootGridDropZone />

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="4">
        {items.map((item) => (
          <DraggableGridCard
            key={item.id}
            item={item}
            onOpenFolder={onOpenFolder}
            onSelect={onSelect}
            onRename={onRename}
            onDelete={onDelete}
          />
        ))}
      </SimpleGrid>
    </VStack>
  );
}