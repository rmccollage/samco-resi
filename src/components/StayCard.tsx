import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { buildWhatsAppUrl, RoomConfig, siteConfig } from '../config/site';
import { MediaSlot } from './MediaSlot';

interface StayCardProps {
  room: RoomConfig;
  index?: number;
  variant?: 'spread' | 'featured' | 'paired';
  className?: string;
}

const RATE_GROUP_LABELS: Record<RoomConfig['rateGroup'], string> = {
  'non-ac': 'Non-AC',
  ac: 'Air-Conditioned',
  family: 'Two-Bedroom / Family',
};

export function StayCard({
  room,
  index = 0,
  variant = 'spread',
  className = '',
}: StayCardProps) {
  const [shared, setShared] = useState(false);
  const leadImage = room.images[0];
  const whatsappMessage =
    room.whatsappMessage ??
    `Hello SAMCO RESIDENCY, I would like to enquire about ${room.name}.`;

  const categoryLabel = RATE_GROUP_LABELS[room.rateGroup];

  const handleShare = async () => {
    const shareText = `${room.name} (${room.price ?? `₹${room.priceNumber}/night`}) at ${siteConfig.brand.name}, Munnar`;
    const shareUrl = `${window.location.origin}/pricing`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: room.name,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Ignore user-cancelled share sheet
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${shareText} — ${shareUrl}`);
        setShared(true);
        window.setTimeout(() => setShared(false), 1800);
      } catch {
        // Ignore clipboard denial
      }
    }
  };

  if (variant === 'paired') {
    return (
      <article
        className={`group flex flex-col justify-between rounded-[34px] bg-white p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)] ${className}`}
      >
        <div>
          {leadImage ? (
            <div className="mb-6">
              <MediaSlot
                asset={leadImage}
                aspectClass="aspect-[4/3]"
                radiusClass="rounded-[26px]"
                hoverZoom
              />
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-4 mb-2.5">
            <p className="eyebrow-label">{categoryLabel}</p>
            <p className="rounded-full bg-[#EEF1EE] px-3.5 py-1 text-sm font-semibold text-[#3F5A4B] tabular-nums whitespace-nowrap">
              ₹{room.priceNumber.toLocaleString('en-IN')}{' '}
              <span className="text-[11px] font-normal text-[#7A8A80]">
                / night
              </span>
            </p>
          </div>

          <h3 className="text-lg font-semibold uppercase tracking-[0.08em] text-[#3F5A4B] leading-[1.35] mb-3">
            {room.name}
          </h3>

          <p className="text-[14.5px] leading-[1.8] text-[#7A8A80] mb-5">
            {room.shortSummary}
          </p>

          <ul className="flex flex-wrap gap-2 mb-6">
            {room.facilities.slice(0, 5).map((item) => (
              <li
                key={item}
                className="rounded-full bg-[#F7F8F6] px-3 py-1 text-[11.5px] font-medium text-[#3F5A4B]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center px-6 py-2.5 whitespace-nowrap"
          >
            Book on WhatsApp
          </a>

          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${room.name}`}
            className="btn-pill-white inline-flex min-h-[48px] items-center gap-1.5 px-5 py-2.5"
          >
            {shared ? (
              <>
                <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Share2 size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  }

  const reverseOnDesktop = variant === 'spread' && index % 2 === 1;

  return (
    <article
      className={`group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center rounded-[36px] bg-white p-5 sm:p-7 lg:p-9 shadow-[0_8px_30px_rgba(0,0,0,0.06)] ${className}`}
    >
      <div
        className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {leadImage ? (
          <MediaSlot
            asset={leadImage}
            aspectClass="aspect-[4/3]"
            radiusClass="rounded-[28px]"
            hoverZoom
          />
        ) : null}
      </div>

      <div
        className={`lg:col-span-6 flex flex-col justify-between ${
          reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="eyebrow-label">
              {categoryLabel}
              {room.capacity ? ` · ${room.capacity}` : ''}
            </p>
            <p className="rounded-full bg-[#EEF1EE] px-4 py-1.5 text-base font-semibold text-[#3F5A4B] tabular-nums whitespace-nowrap">
              ₹{room.priceNumber.toLocaleString('en-IN')}{' '}
              <span className="text-[11px] font-normal text-[#7A8A80]">
                / night
              </span>
            </p>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] leading-[1.3] text-[#3F5A4B] mb-4">
            {room.name}
          </h3>

          <p className="text-[14.5px] sm:text-[15px] leading-[1.8] text-[#7A8A80] max-w-[48ch] mb-6">
            {room.description}
          </p>

          <ul className="flex flex-wrap gap-2 mb-8">
            {room.facilities.map((facility) => (
              <li
                key={facility}
                className="rounded-full bg-[#F7F8F6] px-3.5 py-1.5 text-[12px] font-medium text-[#3F5A4B]"
              >
                {facility}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-sage inline-flex min-h-[50px] items-center justify-center px-7 py-3 whitespace-nowrap"
          >
            Book on WhatsApp
          </a>

          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${room.name}`}
            className="btn-pill-white inline-flex min-h-[50px] items-center gap-1.5 px-5 py-3"
          >
            {shared ? (
              <>
                <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Share2 size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function StayFallback() {
  const { staySection, phones } = siteConfig;
  const primaryPhone = phones[0];

  return (
    <div className="rounded-[36px] bg-white p-8 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7">
        <p className="text-lg font-semibold uppercase tracking-[0.08em] text-[#3F5A4B] mb-2">
          {staySection.fallbackBody}
        </p>
        <p className="text-[14.5px] text-[#7A8A80] leading-[1.8] max-w-[48ch]">
          {staySection.fallbackHint}
        </p>
      </div>

      <div className="lg:col-span-5 flex flex-wrap items-center gap-3.5 lg:justify-end">
        <a
          href={buildWhatsAppUrl(
            'Hello SAMCO RESIDENCY, could you please share room details and rates?',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center px-7 py-3 whitespace-nowrap"
        >
          Message on WhatsApp
        </a>

        <a
          href={`tel:${primaryPhone.e164}`}
          className="btn-pill-white inline-flex min-h-[48px] items-center justify-center px-6 py-3 whitespace-nowrap tabular-nums"
        >
          Call {primaryPhone.display}
        </a>
      </div>
    </div>
  );
}
