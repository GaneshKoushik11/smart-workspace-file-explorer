import { Button, Center, Text, VStack } from '@chakra-ui/react';

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void; }) {
  return <Center py="16"><VStack spacing="4"><Text color="red.500">{message}</Text><Button onClick={onRetry}>Retry</Button></VStack></Center>;
}
