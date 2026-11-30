import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { Link } from '../lib/router';

const HERO_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1742286087572-937f08b947b8?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1677125062182-f23d2c231ba4?auto=format&fit=crop&w=1920&q=82',
  'https://images.pexels.com/photos/13691355/pexels-photo-13691355.jpeg',
];

const HERO_CHIPS = [
  'Family-run',
  'Free parking',
  'Free Wi-Fi',
  'Campfire',
] as const;

export function Hero() {
  const { hero } = siteConfig;
  const whatsappHref = buildWhatsAppUrl(hero.whatsappPrefill);

  const imageCandidates = Array.from(
    new Set([hero.image.src, ...HERO_FALLBACK_IMAGES].filter(Boolean)),
  );
  const [imageIndex, setImageIndex] = useState(0);
  const activeSrc = imageCandidates[imageIndex] ?? '';

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-[#F7F8F6] pb-8 sm:pb-12"
    >
      {/* Large, bright, natural tea hills photograph with heavily curved bottom corners (~48px) and zero dark overlay */}
      <div className="mx-auto max-w-[1440px] px-0 sm:px-4 lg:px-6 pt-0 sm:pt-3">
        <div className="relative h-[46vh] min-h-[300px] sm:h-[52vh] lg:h-[56vh] max-h-[540px] w-full overflow-hidden rounded-b-[48px] sm:rounded-t-[32px] sm:rounded-b-[48px] bg-[#EEF1EE] shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          {activeSrc ? (
            <img
              src={activeSrc}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImageIndex((prev) => prev + 1)}
              style={{ objectPosition: hero.image.focalPoint ?? '50% 45%' }}
              className="h-full w-full object-cover brightness-[1.03] saturate-[0.95]"
            />
          ) : null}
        </div>
      </div>

      {/* Left-aligned sage headline, single subtext line, WhatsApp pill & quiet rooms link */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 lg:pt-14">
        <div className="max-w-[720px]">
          <p
            className="soft-fade-up eyebrow-label mb-3.5"
            style={{ animationDelay: '0ms' }}
          >
            {hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="soft-fade-up heading-sage text-[clamp(1.85rem,4vw,3.15rem)] uppercase mb-4"
            style={{ animationDelay: '70ms' }}
          >
            {hero.headline}
          </h1>

          <p
            className="soft-fade-up max-w-[58ch] text-[14.5px] sm:text-[15px] leading-[1.8] text-[#7A8A80] mb-8"
            style={{ animationDelay: '130ms' }}
          >
            {hero.intro}
          </p>

          <div
            className="soft-fade-up flex flex-wrap items-center gap-x-7 gap-y-4"
            style={{ animationDelay: '190ms' }}
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-sage inline-flex min-h-[50px] items-center justify-center px-8 py-3 whitespace-nowrap"
            >
              {hero.secondaryCtaLabel}
            </a>

            <Link
              to="/pricing"
              className="group soft-link min-h-[48px] px-1 whitespace-nowrap"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* White rounded chips under the hero */}
        <ul
          aria-label="Property essentials"
          className="soft-fade-up mt-10 sm:mt-12 flex flex-wrap items-center gap-3 sm:gap-3.5"
          style={{ animationDelay: '250ms' }}
        >
          {HERO_CHIPS.map((label) => (
            <li
              key={label}
              className="inline-flex min-h-[40px] items-center rounded-full bg-white px-5 py-2 text-[12px] font-medium tracking-[0.08em] text-[#3F5A4B] shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
