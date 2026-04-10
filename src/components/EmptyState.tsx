import { Center, Icon, Text, VStack } from '@chakra-ui/react';
import { FiInbox } from 'react-icons/fi';

export function EmptyState() {
  return <Center py="16"><VStack spacing="3"><Icon as={FiInbox} boxSize="8" color="gray.400" /><Text color="gray.500">No files found.</Text></VStack></Center>;
}
