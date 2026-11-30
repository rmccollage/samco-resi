import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, RoomConfig, siteConfig } from '../config/site';
import { Link } from '../lib/router';
import { MediaSlot } from './MediaSlot';

const RATE_GROUP_LABELS: Record<RoomConfig['rateGroup'], string> = {
  'non-ac': 'Non-AC',
  ac: 'AC',
  family: 'Two-Bedroom',
};

interface RoomShowcaseProps {
  showExperiencesStrip?: boolean;
  showEstimatorLink?: boolean;
}

export function RoomShowcase({
  showExperiencesStrip = true,
  showEstimatorLink = true,
}: RoomShowcaseProps) {
  const { staySection, experiencesSection, pricingSection } = siteConfig;
  const rooms = staySection.rooms;
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    rooms[0]?.id ?? '',
  );

  const activeRoom =
    rooms.find((room) => room.id === selectedRoomId) ?? rooms[0];

  if (!activeRoom) return null;

  const activeImage = activeRoom.images[0];
  const whatsappMessage =
    activeRoom.whatsappMessage ??
    `Hello SAMCO RESIDENCY, I would like to book the ${activeRoom.name}.`;

  const nearbyExperiences = experiencesSection.items.slice(0, 5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left column: vertical selectable list of room types with thumbnails */}
      <div
        role="tablist"
        aria-label="Select a room type"
        className="lg:col-span-5 space-y-2.5"
      >
        {rooms.map((room) => {
          const isSelected = room.id === activeRoom.id;
          const thumb = room.images[0];
          const groupLabel = RATE_GROUP_LABELS[room.rateGroup];

          return (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedRoomId(room.id)}
              className={`group flex w-full min-h-[78px] items-center gap-4 rounded-[28px] p-3 pr-5 text-left transition-all duration-200 ${
                isSelected
                  ? 'bg-[#EEF1EE] shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
                  : 'bg-white/75 hover:bg-white shadow-[0_4px_18px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
              }`}
            >
              <div className="h-[60px] w-[72px] shrink-0 overflow-hidden rounded-[20px] bg-[#EEF1EE]">
                {thumb ? (
                  <MediaSlot
                    asset={thumb}
                    aspectClass="h-full w-full"
                    radiusClass="rounded-[20px]"
                    hoverZoom
                  />
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-0.5">
                  {groupLabel}
                </p>
                <p
                  className={`truncate text-[13.5px] sm:text-[14px] tracking-[0.03em] transition-colors ${
                    isSelected
                      ? 'font-semibold text-[#3F5A4B]'
                      : 'font-medium text-[#3F5A4B]/85 group-hover:text-[#3F5A4B]'
                  }`}
                >
                  {room.name}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-[13.5px] font-semibold text-[#3F5A4B] tabular-nums whitespace-nowrap">
                  ₹{room.priceNumber.toLocaleString('en-IN')}
                </p>
                <p className="text-[10px] tracking-[0.08em] text-[#7A8A80]">
                  / night
                </p>
              </div>
            </button>
          );
        })}

        <p className="px-3 pt-3 text-[13px] leading-[1.7] text-[#7A8A80]">
          {pricingSection.includedEveryRoom} Extra bed &amp; bedding available
          at ₹300 / night.
        </p>
      </div>

      {/* Right column: large rounded detail card with soft fade + Experiences nearby strip */}
      <div className="lg:col-span-7 space-y-6">
        <div
          key={activeRoom.id}
          role="tabpanel"
          aria-label={activeRoom.name}
          className="room-card-fade rounded-[36px] bg-white p-5 sm:p-7 lg:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
        >
          {activeImage ? (
            <div className="mb-6 sm:mb-7">
              <MediaSlot
                asset={activeImage}
                aspectClass="aspect-[16/10]"
                radiusClass="rounded-[28px]"
              />
            </div>
          ) : null}

          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <p className="eyebrow-label mb-2">
                {RATE_GROUP_LABELS[activeRoom.rateGroup]}
                {activeRoom.capacity ? ` · ${activeRoom.capacity}` : ''}
              </p>
              <h3 className="text-lg sm:text-xl font-semibold tracking-[0.08em] uppercase text-[#3F5A4B]">
                {activeRoom.name}
              </h3>
            </div>

            <div className="rounded-full bg-[#EEF1EE] px-4 py-2 text-right shrink-0">
              <p className="text-base sm:text-lg font-semibold text-[#3F5A4B] tabular-nums whitespace-nowrap leading-none">
                ₹{activeRoom.priceNumber.toLocaleString('en-IN')}
                <span className="ml-1 text-[11px] font-normal text-[#7A8A80]">
                  / night
                </span>
              </p>
            </div>
          </div>

          <p className="text-[14.5px] leading-[1.8] text-[#7A8A80] mb-6">
            {activeRoom.description}
          </p>

          {/* Clean amenities list */}
          <ul
            aria-label="Room amenities"
            className="flex flex-wrap gap-2 mb-8"
          >
            {activeRoom.facilities.map((facility) => (
              <li
                key={facility}
                className="rounded-full bg-[#F7F8F6] px-3.5 py-1.5 text-[12px] font-medium tracking-[0.03em] text-[#3F5A4B]"
              >
                {facility}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-sage inline-flex min-h-[50px] items-center justify-center px-8 py-3 whitespace-nowrap"
            >
              Book on WhatsApp
            </a>

            {showEstimatorLink ? (
              <Link
                to="/pricing"
                className="group soft-link min-h-[48px] px-1 whitespace-nowrap"
              >
                <span>Full rates &amp; estimator</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            ) : null}
          </div>
        </div>

        {/* Small "Experiences nearby" strip of rounded thumbnails directly under the card */}
        {showExperiencesStrip && nearbyExperiences.length > 0 ? (
          <div className="rounded-[32px] bg-[#EEF1EE] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="eyebrow-label">Experiences nearby</p>
              <Link
                to="/experiences"
                className="group inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F5A4B] hover:text-[#6F8F7A] transition-colors whitespace-nowrap"
              >
                <span>Explore all</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {nearbyExperiences.map((exp) => (
                <Link
                  key={exp.id}
                  to="/experiences"
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F8F7A] rounded-[22px]"
                >
                  <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                    <MediaSlot
                      asset={exp.image}
                      aspectClass="aspect-square"
                      radiusClass="rounded-[20px]"
                      hoverZoom
                    />
                  </div>
                  <p className="mt-2 truncate text-[11.5px] font-medium text-[#3F5A4B] group-hover:text-[#6F8F7A] transition-colors text-center">
                    {exp.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
