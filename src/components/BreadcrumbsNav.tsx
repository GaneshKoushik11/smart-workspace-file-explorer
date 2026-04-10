import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';
import { FileNode } from '../types/file';

export function BreadcrumbsNav({ breadcrumb, onNavigate }: { breadcrumb: FileNode[]; onNavigate: (id: string | null) => void; }) {
  return (
    <Breadcrumb spacing="8px" separator={<ChevronRightIcon color="gray.500" />}>
      <BreadcrumbItem>
        <BreadcrumbLink onClick={() => onNavigate(null)}>Root</BreadcrumbLink>
      </BreadcrumbItem>
      {breadcrumb.map((item, index) => (
        <BreadcrumbItem key={item.id} isCurrentPage={index === breadcrumb.length - 1}>
          <BreadcrumbLink onClick={() => onNavigate(item.id)}>{item.name}</BreadcrumbLink>
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
}
