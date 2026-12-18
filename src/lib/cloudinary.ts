// Cloudinary helpers.
// Images/videos are uploaded from the admin panel via an *unsigned* upload
// preset; Firestore stores only the resulting URL / public_id. On the public
// site we transform delivery URLs for auto format, auto quality and the right
// responsive width.

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

export const cloudinaryEnabled = Boolean(
  CLOUD_NAME && !CLOUD_NAME.startsWith('your-'),
);

type ImgOpts = { width?: number; height?: number; crop?: string; quality?: string };

/**
 * Build an optimised delivery URL.
 * Accepts either a Cloudinary public_id or a full https URL (e.g. a placeholder
 * from Unsplash). Non-Cloudinary URLs are returned untouched so mock data works.
 */
export function cldUrl(src: string, opts: ImgOpts = {}): string {
  if (!src) return '';
  const isFullUrl = /^https?:\/\//.test(src);
  const isCloudinary = isFullUrl && src.includes('res.cloudinary.com');

  const { width, height, crop = 'fill', quality = 'auto' } = opts;
  const t = [
    'f_auto',
    `q_${quality}`,
    width && `w_${width}`,
    height && `h_${height}`,
    (width || height) && `c_${crop}`,
    'dpr_auto',
  ]
    .filter(Boolean)
    .join(',');

  if (isCloudinary) {
    // Inject the transformation right after '/upload/'.
    return src.replace('/upload/', `/upload/${t}/`);
  }
  if (isFullUrl) return src; // external placeholder — leave as-is
  if (!CLOUD_NAME) return src;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${t}/${src}`;
}

/** A tiny blurred placeholder URL for progressive image loading. */
export function cldBlur(src: string): string {
  if (!src || !src.includes('res.cloudinary.com')) return '';
  return src.replace('/upload/', '/upload/w_24,e_blur:1000,q_1,f_auto/');
}

/** Build a responsive srcset across common widths. */
export function cldSrcSet(src: string, widths = [480, 768, 1024, 1440, 1920]): string {
  return widths.map((w) => `${cldUrl(src, { width: w })} ${w}w`).join(', ');
}

/** Upload a File to Cloudinary via the unsigned preset. Returns the secure URL + public_id. */
export async function uploadToCloudinary(
  file: File,
): Promise<{ url: string; publicId: string }> {
  if (!cloudinaryEnabled || !UPLOAD_PRESET) {
    throw new Error('Cloudinary is not configured. Set VITE_CLOUDINARY_* in .env.local');
  }
  const form = new FormData();
  form.append('file', file);
  form.append('upload_preset', UPLOAD_PRESET);
  const resource = file.type.startsWith('video') ? 'video' : 'image';
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resource}/upload`,
    { method: 'POST', body: form },
  );
  if (!res.ok) throw new Error('Cloudinary upload failed');
  const data = await res.json();
  return { url: data.secure_url as string, publicId: data.public_id as string };
}
