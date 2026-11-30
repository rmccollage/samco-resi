import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../config/site';
import { MediaSlot } from './MediaSlot';
import { Reveal } from './Reveal';

interface GalleryProps {
  items: GalleryItem[];
  maxItems?: number;
}

const MASONRY_RATIOS = [
  'aspect-[3/4]',
  'aspect-[4/3]',
  'aspect-[4/5]',
  'aspect-[1/1]',
  'aspect-[3/4]',
  'aspect-[5/4]',
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[3/4]',
] as const;

export function Gallery({ items, maxItems }: GalleryProps) {
  const photos = useMemo(() => {
    const valid = items.filter((item) => Boolean(item.image.src));
    return typeof maxItems === 'number' ? valid.slice(0, maxItems) : valid;
  }, [items, maxItems]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = useCallback(
    (index: number, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setLightboxIndex(index);
    },
    [],
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? photos[lightboxIndex] : null;
  const total = photos.length;

  return (
    <div>
      {/* Clean rounded masonry grid with generous gaps and gentle hover zoom — zero filters, tags, or captions */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-7 lg:gap-8">
        {photos.map((item, idx) => {
          const aspectClass = MASONRY_RATIOS[idx % MASONRY_RATIOS.length];
          return (
            <div key={item.id} className="break-inside-avoid mb-6 sm:mb-7 lg:mb-8">
              <Reveal delayMs={(idx % 3) * 55}>
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`Open photograph ${idx + 1} of ${total}: ${item.image.alt}`}
                  className="group block w-full overflow-hidden rounded-[28px] sm:rounded-[32px] bg-white p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_38px_rgba(63,90,75,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6F8F7A]"
                >
                  <MediaSlot
                    asset={item.image}
                    aspectClass={aspectClass}
                    radiusClass="rounded-[24px] sm:rounded-[26px]"
                    priority={idx < 3}
                    hoverZoom
                  />
                </button>
              </Reveal>
            </div>
          );
        })}
      </div>

      {/* Calm, airy full-screen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph ${lightboxIndex + 1} of ${total}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta > 0) showPrev();
              else showNext();
            }
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F8F6]/96 backdrop-blur-md p-4 sm:p-8 text-[#3F5A4B]"
        >
          <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4">
            <span className="rounded-full bg-[#EEF1EE] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] tabular-nums text-[#3F5A4B]">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              className="btn-pill-white inline-flex min-h-[46px] items-center gap-2 px-5 py-2"
            >
              <span>Close</span>
              <X size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div
            className="my-auto flex items-center justify-center py-4 sm:py-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <img
              src={activeItem.image.src}
              alt={activeItem.image.alt}
              width={activeItem.image.width}
              height={activeItem.image.height}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full rounded-[28px] object-contain mx-auto block shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
            />
          </div>

          {total > 1 && (
            <div className="mx-auto flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                className="btn-pill-white inline-flex min-h-[48px] items-center gap-1.5 px-6 py-2.5"
              >
                <ChevronLeft size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                className="btn-pill-sage inline-flex min-h-[48px] items-center gap-1.5 px-6 py-2.5"
              >
                <span>Next</span>
                <ChevronRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
