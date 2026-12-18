import { useState } from 'react';
import { cldUrl, cldSrcSet } from '@/lib/cloudinary';

interface Props {
  src: string;
  alt: string;
  width?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  draggable?: boolean;
}

/**
 * Lazy, responsive, blur-up image. Delivers Cloudinary auto-format /
 * auto-quality URLs and a width-based srcset; external placeholder URLs pass
 * through unchanged.
 */
export default function SmartImage({
  src,
  alt,
  width = 1200,
  className = '',
  sizes = '100vw',
  priority = false,
  draggable = true,
}: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={cldUrl(src, { width })}
      srcSet={cldSrcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={draggable}
      onLoad={() => setLoaded(true)}
      className={`${className} transition-[opacity,filter] duration-700 ease-luxe ${
        loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
      }`}
    />
  );
}
