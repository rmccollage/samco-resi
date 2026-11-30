import { ArrowRight } from 'lucide-react';
import { FacilityList } from '../components/FacilityList';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { StayCard, StayFallback } from '../components/StayCard';
import { siteConfig } from '../config/site';
import { Link } from '../lib/router';

export function StayPage() {
  const { facilitiesSection, staySection } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Stay"
        title="Rooms and facilities"
        lead="Non-AC, AC, family suite, and cottage options in Munnar with free parking, Wi-Fi, and a quiet backside viewpoint."
      />

      {/* Rooms as serene white rounded cards */}
      <Section id="rooms" labelledBy="rooms-heading" surface="canvas">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 sm:mb-12">
          <h2
            id="rooms-heading"
            className="heading-sage text-[clamp(1.45rem,2.8vw,2rem)] uppercase"
          >
            {staySection.heading}
          </h2>
          <p className="text-[14px] text-[#7A8A80]">
            {siteConfig.pricingSection.includedEveryRoom}
          </p>
        </div>

        {staySection.rooms.length > 0 ? (
          <div className="space-y-8 sm:space-y-10">
            {staySection.rooms.map((room, index) => (
              <Reveal key={room.id}>
                <StayCard room={room} index={index} variant="spread" />
              </Reveal>
            ))}
          </div>
        ) : (
          <StayFallback />
        )}
      </Section>

      {/* Facilities on pale-green rounded panel */}
      <Section id="facilities" labelledBy="facilities-heading" surface="panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow-label mb-3.5">{facilitiesSection.eyebrow}</p>
            <h2
              id="facilities-heading"
              className="heading-sage text-[clamp(1.45rem,2.8vw,2rem)] uppercase mb-8"
            >
              {facilitiesSection.heading}
            </h2>

            <div className="flex flex-col items-start gap-3.5">
              <Link
                to="/pricing"
                className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-2.5 whitespace-nowrap"
              >
                <span>Compare rates &amp; estimator</span>
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
              >
                <span>Go to Contact</span>
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8">
            <FacilityList items={facilitiesSection.items} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
