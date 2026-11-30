import { type FormEvent, useId, useMemo, useState } from 'react';
import { MediaSlot } from '../components/MediaSlot';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { RoomShowcase } from '../components/RoomShowcase';
import { Section } from '../components/Section';
import { buildWhatsAppUrl, RoomConfig, siteConfig } from '../config/site';

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const start = Date.UTC(y1, m1 - 1, d1);
  const end = Date.UTC(y2, m2 - 1, d2);
  const days = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
}

const ROOM_GROUPS: ReadonlyArray<{
  id: RoomConfig['rateGroup'];
  title: string;
}> = [
  { id: 'non-ac', title: 'Non-AC rooms' },
  { id: 'ac', title: 'AC rooms' },
  { id: 'family', title: 'Two-bedroom & family rooms' },
];

export function PricingPage() {
  const formId = useId();
  const { guestInfo, phones, pricingSection, staySection } = siteConfig;
  const primaryPhone = phones[0];
  const extraBed = pricingSection.addOns[0];

  const groupedRooms = useMemo(() => {
    return ROOM_GROUPS.map((group) => ({
      ...group,
      rooms: staySection.rooms
        .filter((room) => room.rateGroup === group.id)
        .sort((a, b) => a.priceNumber - b.priceNumber),
    })).filter((group) => group.rooms.length > 0);
  }, [staySection.rooms]);

  const orderedRooms = useMemo(
    () => groupedRooms.flatMap((group) => group.rooms),
    [groupedRooms],
  );

  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    orderedRooms[0]?.id ?? '',
  );
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<string>('2');
  const [errors, setErrors] = useState<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>({});
  const [readyWaUrl, setReadyWaUrl] = useState<string>('');

  const selectedRoom = useMemo(
    () =>
      orderedRooms.find((room) => room.id === selectedRoomId) ?? orderedRooms[0],
    [orderedRooms, selectedRoomId],
  );

  const nights = calculateNights(checkIn, checkOut);
  const guestCount = Number(guests);
  const estimatedTotal =
    selectedRoom && nights > 0 ? selectedRoom.priceNumber * nights : 0;

  const hasDateOrderError = Boolean(checkIn && checkOut && checkOut <= checkIn);
  const hasCheckInOutTimes = Boolean(
    guestInfo.checkInTime && guestInfo.checkOutTime,
  );

  const todayIso = new Date().toISOString().split('T')[0];

  const composeEstimateWhatsApp = (): string => {
    if (!selectedRoom) return siteConfig.hero.whatsappPrefill;
    return [
      "Hi, I'd like to ask about availability at Samco Residency.",
      `Room: ${selectedRoom.name} (${formatInr(selectedRoom.priceNumber)} per night)`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Nights: ${nights}`,
      `Guests: ${guests}`,
      `Estimated room total: ${formatInr(estimatedTotal)}`,
    ].join('\n');
  };

  const handleEstimatorSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: {
      checkIn?: string;
      checkOut?: string;
      guests?: string;
    } = {};

    if (!checkIn) {
      nextErrors.checkIn = 'Choose a check-in date.';
    }
    if (!checkOut) {
      nextErrors.checkOut = 'Choose a check-out date.';
    } else if (checkIn && checkOut <= checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    if (!guests || Number.isNaN(guestCount) || guestCount < 1) {
      nextErrors.guests = 'Enter at least 1 guest.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || nights < 1) {
      setReadyWaUrl('');
      return;
    }

    const waUrl = buildWhatsAppUrl(composeEstimateWhatsApp());
    setReadyWaUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={pricingSection.heading}
        lead={`${pricingSection.lead} ${pricingSection.includedEveryRoom}`}
      />

      {/* Interactive two-column room selector + detail card + Experiences nearby */}
      <Section id="room-selector" surface="canvas">
        <Reveal>
          <RoomShowcase showExperiencesStrip showEstimatorLink={false} />
        </Reveal>
      </Section>

      {/* Complete scannable tariff overview grouped by room category */}
      <Section id="tariff-tables" surface="canvas">
        <div className="space-y-16 sm:space-y-20">
          {groupedRooms.map((group, groupIdx) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <h2
                  id={`group-${group.id}`}
                  className="heading-sage text-[clamp(1.35rem,2.5vw,1.85rem)] uppercase"
                >
                  {group.title}
                </h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6F8F7A] tabular-nums">
                  {String(groupIdx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-4">
                {group.rooms.map((room, idx) => {
                  const leadImage = room.images[0];
                  const roomSentence = room.capacity
                    ? `${room.shortSummary} ${room.capacity}.`
                    : room.shortSummary;
                  const roomFacilities = room.facilities.filter(
                    (item) =>
                      !['attached bathroom', 'free wi-fi', 'parking'].includes(
                        item.toLowerCase(),
                      ),
                  );

                  return (
                    <Reveal key={room.id} delayMs={idx * 45}>
                      <article className="group grid grid-cols-1 md:grid-cols-[180px_1fr] lg:grid-cols-[170px_1fr_140px_auto] gap-5 md:gap-7 items-start lg:items-center rounded-[32px] bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                        <div className="w-full md:w-[180px] lg:w-[170px]">
                          {leadImage ? (
                            <MediaSlot
                              asset={leadImage}
                              aspectClass="aspect-[4/3]"
                              radiusClass="rounded-[22px]"
                              hoverZoom
                            />
                          ) : null}
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-semibold uppercase tracking-[0.06em] text-[#3F5A4B] leading-[1.3]">
                            {room.name}
                          </h3>
                          <p className="mt-1.5 text-[14px] text-[#7A8A80] leading-[1.75] max-w-[54ch]">
                            {roomSentence}
                          </p>
                          {roomFacilities.length > 0 ? (
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                              {roomFacilities.map((facility) => (
                                <li
                                  key={facility}
                                  className="rounded-full bg-[#F7F8F6] px-3 py-1 text-[11px] font-medium text-[#3F5A4B]"
                                >
                                  {facility}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>

                        <div className="md:col-start-2 lg:col-start-auto flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-4 lg:gap-0 lg:text-right">
                          <div>
                            <p className="text-lg font-semibold text-[#3F5A4B] tabular-nums whitespace-nowrap">
                              {formatInr(room.priceNumber)}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A8A80] mt-0.5">
                              per night
                            </p>
                            {room.peakPriceNumber ? (
                              <p className="mt-1 text-xs text-[#7A8A80] tabular-nums whitespace-nowrap">
                                {formatInr(room.peakPriceNumber)} in peak season
                              </p>
                            ) : null}
                          </div>

                          <div className="w-full sm:w-auto lg:hidden">
                            <a
                              href={buildWhatsAppUrl(
                                `Hi, I'd like to ask about the ${room.name} at Samco Residency.`,
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-pill-sage inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center px-6 py-2.5 whitespace-nowrap"
                            >
                              Book on WhatsApp
                            </a>
                          </div>
                        </div>

                        <div className="hidden lg:block">
                          <a
                            href={buildWhatsAppUrl(
                              `Hi, I'd like to ask about the ${room.name} at Samco Residency.`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center px-6 py-2.5 whitespace-nowrap"
                          >
                            Book on WhatsApp
                          </a>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </Section>

      {/* Stay Estimator + Good to know on pale-green rounded panel */}
      <Section id="stay-estimator" surface="panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <section
              aria-labelledby="estimator-heading"
              className="rounded-[36px] bg-white p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
            >
              <h2
                id="estimator-heading"
                className="heading-sage text-[clamp(1.4rem,2.6vw,1.9rem)] uppercase mb-2.5"
              >
                Estimate your stay
              </h2>
              <p className="text-[14.5px] text-[#7A8A80] leading-[1.8] mb-8">
                Pick a room, dates, and guest count for one room to see the room
                total.
              </p>

              <form
                onSubmit={handleEstimatorSubmit}
                noValidate
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor={`${formId}-room`}
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
                  >
                    Room
                  </label>
                  <select
                    id={`${formId}-room`}
                    value={selectedRoom?.id ?? ''}
                    onChange={(e) => {
                      setSelectedRoomId(e.target.value);
                      setReadyWaUrl('');
                    }}
                    className="soft-input"
                  >
                    {orderedRooms.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} — {formatInr(room.priceNumber)} per night
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor={`${formId}-checkin`}
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
                    >
                      Check-in
                    </label>
                    <input
                      id={`${formId}-checkin`}
                      type="date"
                      min={todayIso}
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        setReadyWaUrl('');
                        if (errors.checkIn) {
                          setErrors((prev) => ({
                            ...prev,
                            checkIn: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.checkIn)}
                      aria-describedby={
                        errors.checkIn ? `${formId}-checkin-err` : undefined
                      }
                      className="soft-input appearance-none tabular-nums"
                    />
                    {errors.checkIn && (
                      <p
                        id={`${formId}-checkin-err`}
                        className="mt-1.5 pl-1 text-xs font-medium text-[#B0564B]"
                      >
                        {errors.checkIn}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-checkout`}
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
                    >
                      Check-out
                    </label>
                    <input
                      id={`${formId}-checkout`}
                      type="date"
                      min={checkIn || todayIso}
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        setReadyWaUrl('');
                        if (errors.checkOut) {
                          setErrors((prev) => ({
                            ...prev,
                            checkOut: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(
                        errors.checkOut || hasDateOrderError,
                      )}
                      aria-describedby={
                        errors.checkOut ? `${formId}-checkout-err` : undefined
                      }
                      className="soft-input appearance-none tabular-nums"
                    />
                    {errors.checkOut && (
                      <p
                        id={`${formId}-checkout-err`}
                        className="mt-1.5 pl-1 text-xs font-medium text-[#B0564B]"
                      >
                        {errors.checkOut}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-guests`}
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
                    >
                      Guests
                    </label>
                    <input
                      id={`${formId}-guests`}
                      type="number"
                      min={1}
                      max={30}
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        setReadyWaUrl('');
                        if (errors.guests) {
                          setErrors((prev) => ({ ...prev, guests: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={
                        errors.guests ? `${formId}-guests-err` : undefined
                      }
                      className="soft-input tabular-nums"
                    />
                    {errors.guests && (
                      <p
                        id={`${formId}-guests-err`}
                        className="mt-1.5 pl-1 text-xs font-medium text-[#B0564B]"
                      >
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-[24px] bg-[#EEF1EE] px-6 py-5">
                  {selectedRoom && nights > 0 ? (
                    <div className="space-y-1">
                      <p className="text-xl font-semibold text-[#3F5A4B] tabular-nums">
                        Total: {formatInr(estimatedTotal)}
                      </p>
                      <p className="text-[14px] text-[#7A8A80] tabular-nums">
                        {selectedRoom.name}, {nights}{' '}
                        {nights === 1 ? 'night' : 'nights'} at{' '}
                        {formatInr(selectedRoom.priceNumber)} per night.
                      </p>
                    </div>
                  ) : hasDateOrderError ? (
                    <p className="text-sm font-medium text-[#B0564B]">
                      Check-out must be after check-in.
                    </p>
                  ) : selectedRoom ? (
                    <p className="text-[14px] text-[#7A8A80] tabular-nums">
                      {selectedRoom.name} is{' '}
                      {formatInr(selectedRoom.priceNumber)} per night. Choose
                      check-in and check-out dates to see the total.
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="btn-pill-sage inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 whitespace-nowrap"
                  >
                    Send this on WhatsApp
                  </button>

                  {readyWaUrl && (
                    <a
                      href={readyWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="soft-link min-h-[48px] px-2"
                    >
                      Open WhatsApp
                    </a>
                  )}
                </div>
              </form>
            </section>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <section
              aria-labelledby="pricing-notes-heading"
              className="rounded-[36px] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(0,0,0,0.06)] space-y-4 text-[14.5px] text-[#7A8A80] leading-[1.8]"
            >
              <h2
                id="pricing-notes-heading"
                className="heading-sage text-lg uppercase mb-2"
              >
                Good to know
              </h2>

              {extraBed && (
                <p className="tabular-nums text-[#3F5A4B] font-medium">
                  Extra bed and bedding is {formatInr(extraBed.price)} per night
                  and includes 1 extra bed, 1 pillow, and 1 blanket.
                </p>
              )}

              {pricingSection.extraPersonNote && (
                <p>{pricingSection.extraPersonNote}</p>
              )}

              {pricingSection.childPolicy && (
                <p>{pricingSection.childPolicy}</p>
              )}

              {pricingSection.taxNote && <p>{pricingSection.taxNote}</p>}

              {pricingSection.peakSeasonDates && (
                <p>{pricingSection.peakSeasonDates}</p>
              )}

              {hasCheckInOutTimes && (
                <p>
                  Check-in is at {guestInfo.checkInTime} and check-out is at{' '}
                  {guestInfo.checkOutTime}.
                </p>
              )}

              {primaryPhone && (
                <div className="pt-3">
                  <p className="mb-4">
                    Need more than one room or booking for a group?
                  </p>
                  <a
                    href={`tel:${primaryPhone.e164}`}
                    className="btn-pill-white inline-flex min-h-[46px] items-center justify-center px-6 py-2 tabular-nums"
                  >
                    Call +91 {primaryPhone.display}
                  </a>
                </div>
              )}
            </section>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
