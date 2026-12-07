import { Building2 } from 'lucide-react';
import { useState } from 'react';

interface SchoolImageProps {
  src?: string;
  alt: string;
  title: string;
  aspectRatioClass?: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  /** Generate responsive srcset for WebP/AVIF */
  responsive?: boolean;
  /** Base filename without extension for responsive variants */
  baseName?: string;
  /** Directory path for responsive images */
  imageDir?: string;
}

export function SchoolImage({
  src,
  alt,
  title,
  aspectRatioClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  width,
  height,
  responsive = false,
  baseName,
  imageDir = '/media',
}: SchoolImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F3F0F6] border border-[#E8E0F0] flex flex-col items-center justify-center text-center p-6 ${aspectRatioClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-4 border border-[#E8E0F0] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-xs space-y-2.5">
          <div className="mx-auto w-10 h-10 flex items-center justify-center border border-[#D4C8E0] bg-[#FAF9FC] text-[#30203F]">
            <Building2 className="w-5 h-5 text-[#30203F]" />
          </div>
          <p className="font-serif text-lg text-[#30203F] leading-snug">{title}</p>
        </div>
      </div>
    );
  }

  // Generate responsive srcset if enabled
  const generateSrcSet = () => {
    if (!responsive || !baseName || !imageDir) return '';
    const widths = [400, 800, 1200, 1600];
    return widths
      .map((w) => `${imageDir}/${baseName}-${w}w.webp ${w}w`)
      .join(', ');
  };

  // Generate AVIF srcset
  const generateAvifSrcSet = () => {
    if (!responsive || !baseName || !imageDir) return '';
    const widths = [400, 800, 1200, 1600];
    return widths
      .map((w) => `${imageDir}/${baseName}-${w}w.avif ${w}w`)
      .join(', ');
  };

  const srcSet = generateSrcSet();
  const avifSrcSet = generateAvifSrcSet();
  const useResponsive = responsive && srcSet;

  return (
    <div
      className={`relative overflow-hidden bg-[#F3F0F6] ${aspectRatioClass} ${className}`}
    >
      {useResponsive ? (
        <picture>
          {avifSrcSet && (
            <source
              type="image/avif"
              srcSet={avifSrcSet}
              sizes="(max-width: 480px) 400px, (max-width: 768px) 800px, (max-width: 1200px) 1200px, 1600px"
            />
          )}
          {srcSet && (
            <source
              type="image/webp"
              srcSet={srcSet}
              sizes="(max-width: 480px) 400px, (max-width: 768px) 800px, (max-width: 1200px) 1200px, 1600px"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${imgClassName}`}
            width={width}
            height={height}
            decoding="async"
          />
        </picture>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
          width={width}
          height={height}
          decoding="async"
        />
      )}
    </div>
  );
}