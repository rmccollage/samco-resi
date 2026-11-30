import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { FacilityList } from '../components/FacilityList';
import { Gallery } from '../components/Gallery';
import { Hero } from '../components/Hero';
import { MediaSlot } from '../components/MediaSlot';
import { Reveal } from '../components/Reveal';
import { RoomShowcase } from '../components/RoomShowcase';
import { Section } from '../components/Section';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { Link } from '../lib/router';

export function HomePage() {
  const {
    brand,
    channels,
    facilitiesSection,
    gallerySection,
    introSection,
    locationSection,
    phones,
    staySection,
  } = siteConfig;
  const primaryPhone = phones[0];
  const whatsappPinUrl = buildWhatsAppUrl(
    'Hello SAMCO RESIDENCY, please share your Google Maps pin and local road guidance.',
  );

  // Three stacked rounded images beside the tall viewpoint photo in About
  const aboutStackedImages = [
    gallerySection.items[0]?.image ?? introSection.secondaryImage,
    gallerySection.items[1]?.image ?? introSection.secondaryImage,
    introSection.secondaryImage,
  ];

  return (
    <>
      <Hero />

      {/* Section 2: ABOUT — Text left; 1 tall rounded image + 3 small stacked rounded images in thin pale-green frames right */}
      <Section id="overview" labelledBy="intro-heading" surface="canvas">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow-label mb-4">{introSection.eyebrow}</p>

            <h2
              id="intro-heading"
              className="heading-sage text-[clamp(1.5rem,3vw,2.2rem)] uppercase mb-6"
            >
              {introSection.heading}
            </h2>

            <div className="space-y-4 text-[#7A8A80] text-[14.5px] sm:text-[15px] leading-[1.8] max-w-[46ch] mb-8">
              {introSection.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Link
              to="/stay"
              className="group btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
            >
              <span>See rooms and facilities</span>
              <ArrowRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
              {/* One tall rounded image with thin pale-green frame */}
              <div className="col-span-7 rounded-[32px] bg-[#EEF1EE] p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                <MediaSlot
                  asset={introSection.primaryImage}
                  aspectClass="h-full min-h-[340px] sm:min-h-[460px]"
                  radiusClass="rounded-[26px]"
                  className="h-full w-full"
                />
              </div>

              {/* Three small stacked rounded images with thin pale-green frame */}
              <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                {aboutStackedImages.map((img, idx) => (
                  <div
                    key={`${img.id}-${idx}`}
                    className="flex-1 rounded-[26px] bg-[#EEF1EE] p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                  >
                    <MediaSlot
                      asset={img}
                      aspectClass="aspect-[4/3] h-full"
                      radiusClass="rounded-[20px]"
                      className="h-full w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Section 3: PRICING / ROOMS — Two-column interactive selector + fading detail card + Experiences nearby strip */}
      <Section id="rates-summary" labelledBy="rates-heading" surface="canvas">
        <Reveal>
          <div className="mb-10 sm:mb-12 max-w-[640px]">
            <p className="eyebrow-label mb-3.5">{staySection.eyebrow}</p>
            <h2
              id="rates-heading"
              className="heading-sage text-[clamp(1.5rem,3vw,2.2rem)] uppercase mb-4"
            >
              Rooms from ₹999 per night
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-[#7A8A80] leading-[1.8]">
              Seven room categories covering Non-AC, AC, and a Two-Bedroom
              Family Suite. Select any room to view details and book directly on
              WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <RoomShowcase showExperiencesStrip showEstimatorLink />
        </Reveal>
      </Section>

      {/* Section 4: FACILITIES — Light grey-green #EEF1EE rounded panel */}
      <Section id="facilities-summary" labelledBy="fac-heading" surface="panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow-label mb-3.5">{facilitiesSection.eyebrow}</p>
            <h2
              id="fac-heading"
              className="heading-sage text-[clamp(1.45rem,2.8vw,2rem)] uppercase mb-6"
            >
              {facilitiesSection.heading}
            </h2>
            <Link
              to="/experiences"
              className="group btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
            >
              <span>Local experiences</span>
              <ArrowRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8">
            <FacilityList items={facilitiesSection.items} />
          </Reveal>
        </div>
      </Section>

      {/* Section 5: GALLERY — Clean rounded masonry grid with generous gaps & gentle hover zoom */}
      <Section id="gallery-preview" labelledBy="gallery-home-heading" surface="canvas">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="eyebrow-label mb-3.5">{gallerySection.eyebrow}</p>
              <h2
                id="gallery-home-heading"
                className="heading-sage text-[clamp(1.5rem,3vw,2.2rem)] uppercase"
              >
                {gallerySection.heading}
              </h2>
            </div>

            <Link
              to="/gallery"
              className="group btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
            >
              <span>View all photos</span>
              <ArrowRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <Gallery items={gallerySection.items} maxItems={9} />
      </Section>

      {/* Section 6: LOCATION — Rounded map card beside short directions */}
      <Section id="location-preview" labelledBy="location-home-heading" surface="canvas">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-[36px] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
              {channels.googleMapsEmbedUrl ? (
                <div className="h-[320px] sm:h-[400px] w-full overflow-hidden rounded-[28px] bg-[#EEF1EE]">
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
                <div className="flex min-h-[300px] items-center justify-center rounded-[28px] bg-[#EEF1EE] p-8 text-center">
                  <p className="text-sm text-[#7A8A80]">{brand.fullAddress}</p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <p className="eyebrow-label mb-3.5">{locationSection.eyebrow}</p>
            <h2
              id="location-home-heading"
              className="heading-sage text-[clamp(1.45rem,2.8vw,2rem)] uppercase mb-4"
            >
              {locationSection.heading}
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-[#7A8A80] leading-[1.8] mb-6">
              {locationSection.description}
            </p>

            <ul className="space-y-3 mb-8">
              {locationSection.travelDistances.map((item) => (
                <li
                  key={item.label}
                  className="rounded-[24px] bg-white px-5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-[13.5px] text-[#3F5A4B] leading-[1.6]">
                    {item.value}
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={channels.googleMapsUrl || whatsappPinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-sage inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-2.5 whitespace-nowrap"
              >
                <span>{locationSection.directionsCta}</span>
                <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>

              <Link
                to="/location"
                className="group btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
              >
                <span>Route guide</span>
                <ArrowRight
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              {primaryPhone && (
                <a
                  href={`tel:${primaryPhone.e164}`}
                  className="soft-link min-h-[44px] px-2 tabular-nums whitespace-nowrap"
                >
                  <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
                  <span>{primaryPhone.display}</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
