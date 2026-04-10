import 'reactflow/dist/style.css';
import { Box, useColorModeValue } from '@chakra-ui/react';
import ReactFlow, { Background, Controls, Edge, Node } from 'reactflow';
import { FileNode } from '../types/file';
import { flattenTree } from '../utils/fileTree';

export function GraphView({ nodes }: { nodes: FileNode[] }) {
  const bg = useColorModeValue('#ffffff', '#1A202C');
  const border = useColorModeValue('#D6BCFA', '#805AD5');
  const flat = flattenTree(nodes);

  const flowNodes: Node[] = flat.map((item, index) => ({
    id: item.id,
    data: { label: `${item.name} (${item.type})` },
    position: { x: item.depth * 240, y: index * 90 },
    style: { borderRadius: 12, padding: 10, border: `1px solid ${border}`, background: bg }
  }));

  const flowEdges: Edge[] = flat.filter((item) => item.parentId).map((item) => ({
    id: `${item.parentId}-${item.id}`,
    source: item.parentId!,
    target: item.id
  }));

  return (
    <Box borderWidth="1px" borderRadius="xl" h="650px" overflow="hidden">
      <ReactFlow nodes={flowNodes} edges={flowEdges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </Box>
  );
}
