import { FileKind } from '../types/file';

export function detectFileType(name: string, mimeType?: string): FileKind {
  const lower = name.toLowerCase();
  if (mimeType?.startsWith('image/') || /\.(png|jpg|jpeg|webp|gif)$/i.test(lower)) return 'image';
  if (mimeType?.startsWith('video/') || /\.(mp4|webm|ogg)$/i.test(lower)) return 'video';
  if (mimeType === 'application/pdf' || /\.pdf$/i.test(lower)) return 'pdf';
  return 'other';
}

export function formatBytes(bytes?: number) {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}
