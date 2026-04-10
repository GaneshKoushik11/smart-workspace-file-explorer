import { Button, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react';
import { useState } from 'react';

export function CreateFolderDialog({ isOpen, onClose, onSave }: { isOpen: boolean; onClose: () => void; onSave: (name: string) => void; }) {
  const [value, setValue] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create folder</ModalHeader>
        <ModalCloseButton />
        <ModalBody><Input placeholder="Folder name" value={value} onChange={(e) => setValue(e.target.value)} /></ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr="3" onClick={onClose}>Cancel</Button>
          <Button colorScheme="purple" onClick={() => { onSave(value); setValue(''); }}>Create</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
