# Smart Workspace File Explorer

A React + TypeScript + Chakra UI file explorer built to satisfy the assignment requirements.

## Features

- Folder tree sidebar
- File list, grid, and graph views
- Breadcrumb navigation
- Drag-and-drop move support
- Rename, delete, create folder
- Upload files and folder structures
- Debounced search and sorting
- Image, video, PDF, and fallback file preview
- Export JSON at current folder level
- Light and dark mode
- Mock API with optimistic updates, retry, caching, and persisted JSON
- Keyboard accessibility support
- Test scaffolding for coverage

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Test

```bash
npm run test
npm run coverage
```

## Notes

- Folder uploads rely on browser support for `webkitdirectory`.
- PDF preview uses embedded browser rendering.
- Mock API persistence uses localStorage as the source of truth.
