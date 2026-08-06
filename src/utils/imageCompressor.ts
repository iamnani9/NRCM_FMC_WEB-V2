const DEFAULT_AVATAR_FALLBACK = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop';

/**
 * Helper to compress image files before storing in state/localStorage.
 * Converts large camera photos (5MB-15MB) into lightweight optimized base64 strings (~40KB).
 */
export const compressImageFile = (file: File, maxWidth = 600, quality = 0.65): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedBase64);
        } else {
          resolve((event.target?.result as string) || DEFAULT_AVATAR_FALLBACK);
        }
      };
      img.onerror = () => {
        // If image object fails, fallback to raw reader result or default avatar
        resolve((event.target?.result as string) || DEFAULT_AVATAR_FALLBACK);
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => resolve(DEFAULT_AVATAR_FALLBACK);
    reader.readAsDataURL(file);
  });
};

