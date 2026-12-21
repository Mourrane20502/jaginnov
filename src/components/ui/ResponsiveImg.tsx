import type { ImgHTMLAttributes } from 'react';
import type { ResponsiveImage } from '@/types/content';

interface ResponsiveImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'width' | 'height'> {
  image: ResponsiveImage;
  priority?: boolean;
}

export default function ResponsiveImg({ image, priority = false, sizes, ...rest }: ResponsiveImgProps) {
  const srcSet = image.srcSmall ? `${image.srcSmall} ${image.smallWidth ?? 400}w, ${image.src} ${image.width}w` : undefined;
  return (
    <img
      src={image.src}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? '100vw') : undefined}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'auto' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
}
