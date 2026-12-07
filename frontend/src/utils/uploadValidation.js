export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB limit to stay under Vercel's 4.5 MB proxy payload cap

/**
 * Validate an image File before uploading through the Next.js/Vercel rewrite proxy.
 * Returns an error message string if invalid, or null if valid.
 */
export function validateImageFile(file) {
  if (!file) return 'Please select an image file.';
  if (!file.type || !file.type.startsWith('image/')) {
    return 'Please select a valid image file.';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'Image size must be 4 MB or less.';
  }
  return null;
}
