import { supabase, isSupabaseConfigured } from './supabaseClient';

export type BucketName = 'posters' | 'banners' | 'gallery' | 'team' | 'trailers' | 'documents';

/**
 * Uploads a file (File object or Data URL / Blob) to a specified Supabase Storage bucket.
 * Returns the public CDN URL of the uploaded file.
 */
export async function uploadFileToStorage(
  file: File | Blob | string,
  bucket: BucketName,
  customFileName?: string
): Promise<{ url: string; error?: string }> {
  try {
    if (!isSupabaseConfigured()) {
      console.warn(`Supabase not configured. Returning fallback object URL for bucket ${bucket}.`);
      if (typeof file === 'string') {
        return { url: file };
      }
      return { url: URL.createObjectURL(file) };
    }

    let fileToUpload: File | Blob;
    let fileName = customFileName;

    if (typeof file === 'string') {
      // Data URL or URL string
      if (file.startsWith('data:')) {
        const res = await fetch(file);
        fileToUpload = await res.blob();
        const mimeType = fileToUpload.type || 'image/jpeg';
        const ext = mimeType.split('/')[1] || 'png';
        fileName = fileName || `${bucket}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${ext}`;
      } else {
        // Direct URL string
        return { url: file };
      }
    } else {
      fileToUpload = file;
      if (!fileName && 'name' in file) {
        const ext = file.name.split('.').pop();
        const base = file.name.substring(0, file.name.lastIndexOf('.')) || 'file';
        const cleanName = base.replace(/[^a-zA-Z0-9_-]/g, '_');
        fileName = `${cleanName}_${Date.now()}.${ext}`;
      }
    }

    if (!fileName) {
      fileName = `${bucket}_${Date.now()}.png`;
    }

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, fileToUpload, {
        cacheControl: '3600',
        upsert: true
      });

    if (uploadError) {
      console.error(`Supabase Storage upload error (${bucket}):`, uploadError);
      // Fallback to local object URL
      if (typeof file !== 'string') {
        return { url: URL.createObjectURL(file), error: uploadError.message };
      }
      return { url: typeof file === 'string' ? file : '', error: uploadError.message };
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(uploadData.path);

    return { url: publicUrlData.publicUrl };
  } catch (err: any) {
    console.error(`Storage upload exception in bucket ${bucket}:`, err);
    if (typeof file !== 'string') {
      return { url: URL.createObjectURL(file), error: err?.message || 'Upload failed' };
    }
    return { url: typeof file === 'string' ? file : '', error: err?.message || 'Upload failed' };
  }
}
