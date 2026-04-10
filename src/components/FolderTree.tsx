import { Box, Flex, Icon, Text, VStack, useColorModeValue } from '@chakra-ui/react';
import { ChevronDownIcon, ChevronRightIcon } from '@chakra-ui/icons';
import { useDroppable } from '@dnd-kit/core';
import { useState } from 'react';
import { FiFolder, FiFolderPlus } from 'react-icons/fi';
import { FileNode } from '../types/file';

interface Props {
  nodes: FileNode[];
  currentFolderId: string | null;
  onSelectFolder: (id: string | null) => void;
}

function FolderBranch({
  node,
  currentFolderId,
  onSelectFolder,
  depth = 0
}: {
  node: FileNode;
  currentFolderId: string | null;
  onSelectFolder: (id: string) => void;
  depth?: number;
}) {
  const [open, setOpen] = useState(true);
  const activeBg = useColorModeValue('purple.50', 'whiteAlpha.200');
  const hoverBg = useColorModeValue('gray.100', 'whiteAlpha.100');

  const { setNodeRef, isOver } = useDroppable({
    id: node.id,
    data: {
      type: 'folder'
    }
  });

  if (node.type !== 'folder') return null;

  return (
    <Box w="full">
      <Flex
        ref={setNodeRef}
        pl={`${depth * 4 + 2}`}
        pr="2"
        py="2"
        borderRadius="md"
        align="center"
        gap="2"
        cursor="pointer"
        bg={isOver ? activeBg : currentFolderId === node.id ? activeBg : 'transparent'}
        transition="background-color 0.2s ease, transform 0.2s ease"
        _hover={{ bg: hoverBg }}
        onClick={() => onSelectFolder(node.id)}
      >
        <Box
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          <Icon as={open ? ChevronDownIcon : ChevronRightIcon} boxSize={4} />
        </Box>

        <Icon as={open ? FiFolderPlus : FiFolder} />
        <Text fontSize="sm" noOfLines={1}>
          {node.name}
        </Text>
      </Flex>

      {open &&
        node.children
          ?.filter((child) => child.type === 'folder')
          .map((child) => (
            <FolderBranch
              key={child.id}
              node={child}
              currentFolderId={currentFolderId}
              onSelectFolder={onSelectFolder}
              depth={depth + 1}
            />
          ))}
    </Box>
  );
}

export function FolderTree({ nodes, currentFolderId, onSelectFolder }: Props) {
  const activeBg = useColorModeValue('purple.50', 'whiteAlpha.200');

  const { setNodeRef, isOver } = useDroppable({
    id: '__root__',
    data: {
      type: 'root'
    }
  });

  return (
    <VStack align="stretch" spacing="1">
      <Flex
        ref={setNodeRef}
        px="2"
        py="2"
        borderRadius="md"
        cursor="pointer"
        bg={isOver ? activeBg : currentFolderId === null ? activeBg : 'transparent'}
        onClick={() => onSelectFolder(null)}
      >
        <Text fontSize="sm" fontWeight="semibold">
          Root
        </Text>
      </Flex>

      {nodes
        .filter((node) => node.type === 'folder')
        .map((node) => (
          <FolderBranch
            key={node.id}
            node={node}
            currentFolderId={currentFolderId}
            onSelectFolder={onSelectFolder}
          />
        ))}
    </VStack>
  );
}