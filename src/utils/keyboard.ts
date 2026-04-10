import React from 'react';

export function handleExplorerKeyDown(
  event: React.KeyboardEvent,
  options: {
    isFolder: boolean;
    onOpenFolder: () => void;
    onSelect: () => void;
    onRename: () => void;
    onDelete: () => void;
  }
) {
  if (event.key === 'Enter') {
    if (options.isFolder) options.onOpenFolder();
    else options.onSelect();
  }

  if (event.key === 'F2') {
    event.preventDefault();
    options.onRename();
  }

  if (event.key === 'Delete') {
    event.preventDefault();
    options.onDelete();
  }

  if (event.key === ' ') {
    event.preventDefault();
    options.onSelect();
  }
}
