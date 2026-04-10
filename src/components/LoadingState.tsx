import { Center, Spinner, Text, VStack } from '@chakra-ui/react';

export function LoadingState() {
  return <Center py="16"><VStack><Spinner size="lg" color="purple.500" /><Text>Loading explorer...</Text></VStack></Center>;
}
