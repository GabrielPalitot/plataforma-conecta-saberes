import { ResourceResponseDto } from "@/lib/generated-api";
import { resourcesApi } from "./api-client";

export function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}
export type Order = 'asc' | 'desc';

export function getComparator<Key extends keyof any>(
  order: Order,
  orderBy: Key,
): (a: { [key in Key]: number | string }, b: { [key in Key]: number | string }) => number {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

export function avatarLetters(name: string) {
  const avatarLetters = name
    ? name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
    : '';
  const avatarName = avatarLetters.slice(0, 2);
  return avatarName;
}

export function formatBytes(bytes: number, decimals = 2) {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export async function handleStandardDownload(file: ResourceResponseDto) {
  try {
    const response = await resourcesApi.resourceControllerDownloadResource({
      resourceId: file.id,
    });

    const { url } = response.data.data;

    let finalUrl = url;

    if (url && !url.startsWith('http')) {
      const cleanPath = url.startsWith('/') ? url.slice(1) : url;
      const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
      finalUrl = `${baseUrl}/${cleanPath}`;
    }

    if (!finalUrl) return;

    const fileResponse = await fetch(finalUrl);
    const blob = await fileResponse.blob();
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = file.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error('Error downloading file:', error);
  }
}
