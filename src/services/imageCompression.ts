import { MAX_IMAGE_UPLOAD_KB } from '@/lib/constants';

export interface CompressedImageResult {
  file: File;
  previewUrl: string;
  sizeKb: number;
  width: number;
  height: number;
}

/**
 * Compresses and resizes an image client-side to WebP (<= ~200KB) before upload
 * to minimise mobile data usage and Supabase Storage egress.
 */
export async function compressImageToWebP(
  inputFile: File,
  maxWidth = 1280,
  maxSizeKb = MAX_IMAGE_UPLOAD_KB,
): Promise<CompressedImageResult> {
  if (!inputFile.type.startsWith('image/')) {
    return {
      file: inputFile,
      previewUrl: URL.createObjectURL(inputFile),
      sizeKb: Math.round(inputFile.size / 1024),
      width: 0,
      height: 0,
    };
  }

  const bitmap = await loadImage(inputFile);
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable for image compression');
  }
  ctx.drawImage(bitmap, 0, 0, width, height);

  let quality = 0.82;
  let blob = await canvasToBlob(canvas, 'image/webp', quality);
  while (blob.size / 1024 > maxSizeKb && quality > 0.35) {
    quality -= 0.12;
    blob = await canvasToBlob(canvas, 'image/webp', quality);
  }

  const baseName = inputFile.name.replace(/\.[^.]+$/, '');
  const compressedFile = new File([blob], `${baseName}.webp`, { type: 'image/webp' });
  return {
    file: compressedFile,
    previewUrl: URL.createObjectURL(compressedFile),
    sizeKb: Math.max(1, Math.round(compressedFile.size / 1024)),
    width,
    height,
  };
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to decode image for compression'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('Image compression produced an empty blob'));
        else resolve(blob);
      },
      type,
      quality,
    );
  });
}
