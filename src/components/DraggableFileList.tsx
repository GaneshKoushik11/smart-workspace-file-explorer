import {
  Box,
  Flex,
  HStack,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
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

function RootDropZone() {
  const overBg = useColorModeValue('purple.50', 'whiteAlpha.200');
  const borderColor = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');
  const textColor = useColorModeValue('gray.500', 'gray.300');
  const { setNodeRef, isOver } = useDroppable({ id: '__root__' });

  return (
    <Box
      ref={setNodeRef}
      px="4"
      py="3"
      borderBottomWidth="1px"
      borderStyle="dashed"
      borderColor={borderColor}
      bg={isOver ? overBg : 'transparent'}
      color={textColor}
      fontSize="sm"
      transition="background-color 0.2s ease, border-color 0.2s ease"
    >
      Drop here to move to Root
    </Box>
  );
}

function DraggableRow({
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
  const hoverBg = useColorModeValue('blackAlpha.50', 'whiteAlpha.100');
  const overBg = useColorModeValue('purple.50', 'whiteAlpha.200');
  const mutedText = useColorModeValue('gray.600', 'gray.300');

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
    <Flex
      ref={(node) => {
        setDragRef(node);
        setDropRef(node);
      }}
      style={{
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.45 : 1
      }}
      px="4"
      py="3"
      align="center"
      justify="space-between"
      borderBottomWidth="1px"
      bg={isOver ? overBg : 'transparent'}
      transition="background-color 0.2s ease, transform 0.2s ease, opacity 0.2s ease"
      _hover={{ bg: hoverBg }}
      onDoubleClick={() => {
        if (item.type === 'folder') onOpenFolder(item.id);
        else onSelect(item.id);
      }}
      onClick={() => onSelect(item.id)}
      role="button"
      tabIndex={0}
    >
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
        <Icon as={item.type === 'folder' ? FiFolder : FiFile} />
        <Text noOfLines={1}>{item.name}</Text>
      </HStack>

      <HStack spacing="6" display={{ base: 'none', md: 'flex' }} color={mutedText}>
        <Text w="90px">{item.fileType || item.type}</Text>
        <Text w="90px">{formatBytes(item.size)}</Text>
        <Text w="160px">
          {item.modifiedAt ? new Date(item.modifiedAt).toLocaleString() : '—'}
        </Text>
      </HStack>

      <Menu>
        <MenuButton
          as={IconButton}
          aria-label="Actions"
          icon={<FiMoreVertical />}
          variant="ghost"
          onClick={(e) => e.stopPropagation()}
        />
        <MenuList>
          <MenuItem onClick={() => onRename(item)}>Rename</MenuItem>
          <MenuItem onClick={() => onDelete(item)}>Delete</MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
}

export function DraggableFileList({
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
  const borderColor = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');

  return (
    <Box
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="xl"
      overflow="hidden"
      transition="background-color 0.28s ease, border-color 0.28s ease"
    >
      <RootDropZone />
      {items.map((item) => (
        <DraggableRow
          key={item.id}
          item={item}
          onOpenFolder={onOpenFolder}
          onSelect={onSelect}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
}