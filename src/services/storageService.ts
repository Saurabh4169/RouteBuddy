import { env } from '@/lib/env';
import { compressImageToWebP } from './imageCompression';
import { getSupabaseClient } from './supabaseClient';

export interface UploadedDocumentResult {
  storagePath: string;
  previewUrl: string;
  sizeKb: number;
}

/**
 * Compresses image documents to <=200KB WebP and uploads to object storage.
 * Note: Document URLs are only resolved during admin review, never in list queries.
 */
export async function uploadDriverDocument(
  driverId: string,
  docType: string,
  rawFile: File,
): Promise<UploadedDocumentResult> {
  const compressed = await compressImageToWebP(rawFile);
  const storagePath = `drivers/${driverId}/${docType}-${Date.now()}.webp`;

  if (env.VITE_USE_MOCK_API) {
    return {
      storagePath,
      previewUrl: compressed.previewUrl,
      sizeKb: compressed.sizeKb,
    };
  }

  const supabase = await getSupabaseClient();
  const { error } = await supabase.storage
    .from('driver-documents')
    .upload(storagePath, compressed.file, {
      cacheControl: '31536000',
      contentType: compressed.file.type,
      upsert: true,
    });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  return {
    storagePath,
    previewUrl: compressed.previewUrl,
    sizeKb: compressed.sizeKb,
  };
}
