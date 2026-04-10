import { FileNode } from '../types/file';

export const initialData: FileNode[] = [
  {
    id: '1',
    name: 'Projects',
    type: 'folder',
    parentId: null,
    modifiedAt: '2026-04-01T10:00:00.000Z',
    children: [
      {
        id: '2',
        name: 'Designs',
        type: 'folder',
        parentId: '1',
        modifiedAt: '2026-04-02T10:00:00.000Z',
        children: [
          {
            id: '3',
            name: 'LandingPage.png',
            type: 'file',
            parentId: '2',
            fileType: 'image',
            mimeType: 'image/png',
            size: 512000,
            modifiedAt: '2026-04-02T11:00:00.000Z',
            url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'
          },
          {
            id: '4',
            name: 'Wireframe.pdf',
            type: 'file',
            parentId: '2',
            fileType: 'pdf',
            mimeType: 'application/pdf',
            size: 210000,
            modifiedAt: '2026-04-02T12:00:00.000Z',
            url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
          }
        ]
      },
      {
        id: '5',
        name: 'Videos',
        type: 'folder',
        parentId: '1',
        modifiedAt: '2026-04-03T10:00:00.000Z',
        children: [
          {
            id: '6',
            name: 'Demo.mp4',
            type: 'file',
            parentId: '5',
            fileType: 'video',
            mimeType: 'video/mp4',
            size: 5048000,
            modifiedAt: '2026-04-03T12:00:00.000Z',
            url: 'https://www.w3schools.com/html/mov_bbb.mp4'
          }
        ]
      },
      {
        id: '7',
        name: 'README.txt',
        type: 'file',
        parentId: '1',
        fileType: 'other',
        mimeType: 'text/plain',
        size: 3200,
        modifiedAt: '2026-04-04T13:00:00.000Z',
        url: '/README.txt'
      }
    ]
  },
  {
    id: '8',
    name: 'Archives',
    type: 'folder',
    parentId: null,
    modifiedAt: '2026-04-05T10:00:00.000Z',
    children: [
      {
        id: '9',
        name: 'OldProject.zip',
        type: 'file',
        parentId: '8',
        fileType: 'other',
        mimeType: 'application/zip',
        size: 12000000,
        modifiedAt: '2026-04-05T14:00:00.000Z',
        url: '/OldProject.zip'
      }
    ]
  }
];
