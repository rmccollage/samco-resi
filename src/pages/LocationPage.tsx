import { type KeyboardEvent, useState } from 'react';
import { ExternalLink, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { buildWhatsAppUrl, siteConfig } from '../config/site';

type DirectionTabId = 'aluva' | 'cok';

interface DistanceItem {
  id: string;
  label: string;
  sublabel: string;
  distance: string;
  duration: string;
}

interface TimelineStep {
  title: string;
  detail: string;
}

const DISTANCE_ITEMS: ReadonlyArray<DistanceItem> = [
  {
    id: 'nearest-town',
    label: 'Nearest town',
    sublabel: 'Munnar Town via NH 85',
    distance: 'approx. 20–24 km',
    duration: 'approx. 35–45 min drive',
  },
  {
    id: 'railway-station',
    label: 'Railway station',
    sublabel: 'Aluva Railway Station',
    distance: 'approx. 90–95 km',
    duration: 'approx. 2.5–3 hrs drive',
  },
  {
    id: 'airport',
    label: 'Airport',
    sublabel: 'Cochin International (COK)',
    distance: 'approx. 85–90 km',
    duration: 'approx. 2.5–3 hrs drive',
  },
];

const DIRECTION_TABS: ReadonlyArray<{
  id: DirectionTabId;
  label: string;
  steps: ReadonlyArray<TimelineStep>;
}> = [
  {
    id: 'aluva',
    label: 'From Aluva Railway Station',
    steps: [
      {
        title: 'Perumbavoor & Kothamangalam',
        detail: 'Drive east from Aluva Railway Station toward Kothamangalam.',
      },
      {
        title: 'NH 85 (Kochi–Munnar Highway)',
        detail: 'Join NH 85 heading uphill toward Munnar.',
      },
      {
        title: 'Neriamangalam & Adimali',
        detail: 'Continue through Neriamangalam and Adimali along the highway.',
      },
      {
        title: 'Anaviratty',
        detail: 'Continue uphill past Adimali into Anaviratty.',
      },
      {
        title: 'Anaviratty Brethren Church (final turn)',
        detail: 'Look for Anaviratty Brethren Church near the final turn.',
      },
    ],
  },
  {
    id: 'cok',
    label: 'From Cochin Airport (COK)',
    steps: [
      {
        title: 'Perumbavoor & Kothamangalam',
        detail: 'Head east from the airport toward Perumbavoor and Kothamangalam.',
      },
      {
        title: 'NH 85 (Kochi–Munnar Highway)',
        detail: 'Join NH 85 heading up toward Munnar.',
      },
      {
        title: 'Neriamangalam & Adimali',
        detail: 'Follow the ghat road through Neriamangalam and Adimali.',
      },
      {
        title: 'Anaviratty',
        detail: 'Continue uphill along NH 85 into Anaviratty.',
      },
      {
        title: 'Anaviratty Brethren Church (final turn)',
        detail:
          'Watch for Anaviratty Brethren Church as your landmark near the last turn.',
      },
    ],
  },
];

export function LocationPage() {
  const { brand, channels, locationSection, phones } = siteConfig;
  const primaryPhone = phones[0];
  const whatsappPinUrl = buildWhatsAppUrl(
    'Hello SAMCO RESIDENCY, please share your Google Maps pin and local road guidance.',
  );

  const [activeTab, setActiveTab] = useState<DirectionTabId>('aluva');

  const currentTab =
    DIRECTION_TABS.find((tab) => tab.id === activeTab) ?? DIRECTION_TABS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveTab((prev) => (prev === 'aluva' ? 'cok' : 'aluva'));
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Location"
        title={locationSection.heading}
        lead={locationSection.description}
      />

      {/* Rounded map card beside short directions & travel times */}
      <Section id="map-and-arrival" surface="canvas">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-[36px] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
              {channels.googleMapsEmbedUrl ? (
                <div className="h-[340px] sm:h-[440px] w-full overflow-hidden rounded-[28px] bg-[#EEF1EE]">
                  <iframe
                    src={channels.googleMapsEmbedUrl}
                    title="Map showing SAMCO RESIDENCY in Anaviratty, Munnar, Kerala"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 block"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col justify-between rounded-[28px] p-6 sm:p-8 bg-[#EEF1EE]">
                  <p className="text-base font-medium text-[#3F5A4B]">
                    {brand.fullAddress}
                  </p>
                  <p className="text-sm text-[#7A8A80] max-w-[48ch] leading-[1.8]">
                    {locationSection.pendingMapNote}
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-5 sm:px-6">
                <div>
                  <p className="eyebrow-label mb-1">{brand.name}</p>
                  <p className="text-base font-semibold uppercase tracking-[0.06em] text-[#3F5A4B]">
                    Anaviratty, Munnar
                  </p>
                </div>

                <a
                  href={channels.googleMapsUrl || whatsappPinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-2.5 whitespace-nowrap self-start sm:self-auto"
                >
                  <span>{locationSection.directionsCta}</span>
                  <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5 space-y-5">
            <h2 className="heading-sage text-[clamp(1.35rem,2.4vw,1.8rem)] uppercase">
              Distances &amp; travel times
            </h2>

            <div className="space-y-4">
              {DISTANCE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[28px] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                >
                  <p className="eyebrow-label mb-2">{item.label}</p>
                  <p className="text-lg font-semibold text-[#3F5A4B] tabular-nums">
                    {item.distance}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#6F8F7A] tabular-nums">
                    {item.duration}
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#7A8A80]">
                    {item.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Route directions timeline + Host guidance sidebar on pale-green rounded panel */}
      <Section id="route-directions" surface="panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="heading-sage text-[clamp(1.4rem,2.6vw,1.9rem)] uppercase mb-6">
              Route directions
            </h2>

            <div
              role="tablist"
              aria-label="Choose starting point"
              className="flex flex-wrap gap-3 mb-8"
            >
              {DIRECTION_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={handleTabKeyDown}
                    className={`min-h-[46px] rounded-full px-5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-all duration-200 ${
                      selected
                        ? 'bg-[#6F8F7A] text-white shadow-[0_8px_30px_rgba(111,143,122,0.22)]'
                        : 'bg-white text-[#3F5A4B] shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:bg-[#F7F8F6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              key={currentTab.id}
              id={`panel-${currentTab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${currentTab.id}`}
              className="room-card-fade"
            >
              <ol className="space-y-3.5">
                {currentTab.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="rounded-[26px] bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex items-baseline gap-4"
                  >
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#6F8F7A] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold uppercase tracking-[0.06em] text-[#3F5A4B]">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[14px] text-[#7A8A80] leading-[1.75]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}

                <li className="rounded-[26px] bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#6F8F7A] tabular-nums shrink-0">
                      {String(currentTab.steps.length + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold uppercase tracking-[0.06em] text-[#3F5A4B]">
                        Call us as you approach for live guidance
                      </p>
                      <p className="mt-1 text-[14px] text-[#7A8A80]">
                        We&apos;ll guide you right to the property entrance.
                      </p>
                    </div>
                  </div>
                  {primaryPhone && (
                    <a
                      href={`tel:${primaryPhone.e164}`}
                      className="btn-pill-sage inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2 whitespace-nowrap shrink-0 tabular-nums self-start sm:self-auto"
                    >
                      <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
                      <span>+91 {primaryPhone.display}</span>
                    </a>
                  )}
                </li>
              </ol>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <aside
              aria-labelledby="road-guidance-heading"
              className="rounded-[36px] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(0,0,0,0.06)] space-y-6"
            >
              <div>
                <h2
                  id="road-guidance-heading"
                  className="heading-sage text-lg uppercase leading-[1.35]"
                >
                  Call for local road guidance
                </h2>
                <p className="mt-3 text-[14.5px] text-[#7A8A80] leading-[1.8]">
                  Reach us before starting your hill drive for road updates or a
                  live WhatsApp location pin.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {phones.map((phone) => (
                  <a
                    key={phone.e164}
                    href={`tel:${phone.e164}`}
                    className="btn-pill-white inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-2.5 whitespace-nowrap tabular-nums"
                  >
                    <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>+91 {phone.display}</span>
                  </a>
                ))}

                <a
                  href={whatsappPinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center px-6 py-2.5 whitespace-nowrap"
                >
                  WhatsApp
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
