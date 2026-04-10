import { Box, Button, Heading, Image, Link, Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay, Text, VStack, useDisclosure } from '@chakra-ui/react';
import { FileNode } from '../types/file';
import { formatBytes } from '../utils/fileTypes';

export function FilePreviewPanel({ node }: { node: FileNode | null }) {
  const imageModal = useDisclosure();

  if (!node) {
    return <Box p="6" borderWidth="1px" borderRadius="xl" h="100%"><Text color="gray.500">Select a file to preview.</Text></Box>;
  }

  return (
    <VStack align="stretch" spacing="4" p="5" borderWidth="1px" borderRadius="xl" h="100%">
      <Heading size="md">{node.name}</Heading>
      <Text fontSize="sm" color="gray.500">Type: {node.fileType || node.type}</Text>
      <Text fontSize="sm" color="gray.500">Size: {formatBytes(node.size)}</Text>
      <Text fontSize="sm" color="gray.500">Updated: {node.modifiedAt ? new Date(node.modifiedAt).toLocaleString() : '—'}</Text>

      {node.type === 'file' && node.fileType === 'image' && node.url && (
        <>
          <Image src={node.url} alt={node.name} objectFit="contain" maxH="360px" borderRadius="lg" cursor="zoom-in" onClick={imageModal.onOpen} />
          <Modal isOpen={imageModal.isOpen} onClose={imageModal.onClose} size="6xl" isCentered>
            <ModalOverlay />
            <ModalContent>
              <ModalCloseButton />
              <ModalBody p="4"><Image src={node.url} alt={node.name} objectFit="contain" maxH="85vh" w="100%" /></ModalBody>
            </ModalContent>
          </Modal>
        </>
      )}

      {node.type === 'file' && node.fileType === 'video' && node.url && (
        <Box as="video" src={node.url} controls preload="metadata" borderRadius="lg" maxH="360px" w="100%" />
      )}

      {node.type === 'file' && node.fileType === 'pdf' && node.url && (
        <Box as="iframe" src={node.url} w="100%" h="420px" border="none" borderRadius="lg" />
      )}

      {node.type === 'file' && node.fileType === 'other' && (
        <>
          <Text color="gray.600">Preview not available for this file type.</Text>
          {node.url && <Button as={Link} href={node.url} download colorScheme="purple">Download file</Button>}
        </>
      )}
    </VStack>
  );
}
