import { Button, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { FileNode } from '../types/file';

export function RenameDialog({ node, isOpen, onClose, onSave }: { node: FileNode | null; isOpen: boolean; onClose: () => void; onSave: (name: string) => void; }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue(node?.name || '');
  }, [node]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Rename item</ModalHeader>
        <ModalCloseButton />
        <ModalBody><Input value={value} onChange={(e) => setValue(e.target.value)} /></ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr="3" onClick={onClose}>Cancel</Button>
          <Button colorScheme="purple" onClick={() => onSave(value)}>Save</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
