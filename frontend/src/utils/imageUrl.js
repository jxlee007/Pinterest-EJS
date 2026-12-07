/**
 * Resolve an image path to a URL.
 * Returns Cloudinary/external URLs directly, and proxies legacy local filenames via Next.js rewrites.
 */
export function getImageUrl(imagePath) {
  if (!imagePath) return '';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  return `/images/uploads/${imagePath}`;
}
