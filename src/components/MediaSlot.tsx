import { useState } from 'react';
import { ImageAsset } from '../config/site';

interface MediaSlotProps {
  asset: ImageAsset;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
  radiusClass?: string;
  hoverZoom?: boolean;
}

export function MediaSlot({
  asset,
  priority = false,
  className = '',
  aspectClass,
  radiusClass = 'rounded-[28px]',
  hoverZoom = false,
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !asset.src || hasError;

  const computedAspect = aspectClass ?? '';
  const ratioStyle =
    !computedAspect && asset.width && asset.height
      ? { aspectRatio: `${asset.width} / ${asset.height}` }
      : undefined;

  if (showPlaceholder) {
    return (
      <div
        className={`flex items-end overflow-hidden ${radiusClass} bg-[#EEF1EE] text-[#7A8A80] ${computedAspect} ${className}`}
        style={ratioStyle}
        role="img"
        aria-label={asset.alt}
      >
        <div className="p-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6F8F7A]">
            {asset.placeholderCaption ?? asset.alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${radiusClass} bg-[#EEF1EE] ${computedAspect} ${className}`}
      style={ratioStyle}
    >
      <picture>
        {asset.avifSrcSet ? (
          <source
            type="image/avif"
            srcSet={asset.avifSrcSet}
            sizes={asset.sizes}
          />
        ) : null}
        {asset.webpSrcSet ? (
          <source
            type="image/webp"
            srcSet={asset.webpSrcSet}
            sizes={asset.sizes}
          />
        ) : null}
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes={asset.sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition: asset.focalPoint ?? '50% 50%' }}
          className={`h-full w-full object-cover block ${
            hoverZoom
              ? 'transition-transform duration-700 ease-out group-hover:scale-[1.035]'
              : ''
          }`}
        />
      </picture>
    </div>
  );
}
