# smart-workspace-file-explorer

Smart Workspace File Explorer is a modern, fully interactive file management application built with React, TypeScript, and Chakra UI. It provides a seamless user experience similar to desktop file systems, with advanced capabilities such as drag-and-drop file organization, multiple view modes (list, grid, and graph), real-time search, sorting, and inline previews for images, videos, and PDFs.

The application uses a JSON-based folder structure as the source of truth, backed by a mock API with caching and optimistic updates. It also includes dark/light theming, responsive design, keyboard accessibility, and export functionality, making it a scalable and extensible solution for file management interfaces.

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
