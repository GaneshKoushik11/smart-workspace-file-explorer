import { Button, Flex, HStack, IconButton, Input, Select, useColorMode, useColorModeValue } from '@chakra-ui/react';
import { FiGrid, FiList, FiMoon, FiSun, FiShare2, FiUpload, FiGitBranch, FiFolderPlus } from 'react-icons/fi';

interface Props {
  search: string;
  setSearch: (value: string) => void;
  viewMode: 'list' | 'grid' | 'graph';
  setViewMode: (mode: 'list' | 'grid' | 'graph') => void;
  sortKey: 'name' | 'size' | 'date';
  setSortKey: (value: 'name' | 'size' | 'date') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (value: 'asc' | 'desc') => void;
  onExport: () => void;
  onOpenUpload: () => void;
  onOpenFolderUpload: () => void;
  onCreateFolder: () => void;
}

export function Toolbar(props: Props) {
  const { colorMode, toggleColorMode } = useColorMode();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('blackAlpha.200', 'whiteAlpha.200');

  return (
    <Flex
      wrap="wrap"
      gap="3"
      p="4"
      bg={bg}
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="xl"
      justify="space-between"
      align="center"
      transition="background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.2s ease"
      _hover={{ boxShadow: 'sm' }}
    >
      <HStack spacing="3" flex="1" minW="260px" flexWrap="wrap">
        <Input
          placeholder="Search files and folders"
          value={props.search}
          onChange={(e) => props.setSearch(e.target.value)}
          maxW="320px"
          transition="all 0.2s ease"
          _focusVisible={{ transform: 'translateY(-1px)' }}
        />
        <Select
          value={props.sortKey}
          onChange={(e) => props.setSortKey(e.target.value as 'name' | 'size' | 'date')}
          maxW="140px"
          transition="all 0.2s ease"
        >
          <option value="name">Name</option>
          <option value="size">Size</option>
          <option value="date">Date</option>
        </Select>
        <Select
          value={props.sortOrder}
          onChange={(e) => props.setSortOrder(e.target.value as 'asc' | 'desc')}
          maxW="120px"
          transition="all 0.2s ease"
        >
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </Select>
      </HStack>

      <HStack spacing="2" flexWrap="wrap">
        <IconButton aria-label="List view" icon={<FiList />} onClick={() => props.setViewMode('list')} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }} />
        <IconButton aria-label="Grid view" icon={<FiGrid />} onClick={() => props.setViewMode('grid')} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }} />
        <IconButton aria-label="Graph view" icon={<FiGitBranch />} onClick={() => props.setViewMode('graph')} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }} />
        <Button leftIcon={<FiFolderPlus />} onClick={props.onCreateFolder} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }}>New folder</Button>
        <Button leftIcon={<FiShare2 />} onClick={props.onExport} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }}>Export JSON</Button>
        <Button leftIcon={<FiUpload />} onClick={props.onOpenUpload} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }}>Upload files</Button>
        <Button leftIcon={<FiUpload />} colorScheme="purple" onClick={props.onOpenFolderUpload} transition="all 0.2s ease" _hover={{ transform: 'translateY(-1px)' }}>Upload folder</Button>
        <IconButton
          aria-label="Toggle color mode"
          icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
          onClick={toggleColorMode}
          transition="all 0.2s ease"
          _hover={{ transform: 'rotate(10deg) scale(1.04)' }}
        />
      </HStack>
    </Flex>
  );
}