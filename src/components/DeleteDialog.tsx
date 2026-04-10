import { Button, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import { FileNode } from '../types/file';

export function DeleteDialog({ node, isOpen, onClose, onConfirm }: { node: FileNode | null; isOpen: boolean; onClose: () => void; onConfirm: () => void; }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Delete item</ModalHeader>
        <ModalCloseButton />
        <ModalBody><Text>Are you sure you want to delete {node?.name}?</Text></ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr="3" onClick={onClose}>Cancel</Button>
          <Button colorScheme="red" onClick={onConfirm}>Delete</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
