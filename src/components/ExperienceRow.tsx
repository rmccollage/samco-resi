import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, ExperienceConfig } from '../config/site';
import { MediaSlot } from './MediaSlot';

interface ExperienceRowProps {
  experience: ExperienceConfig;
  index: number;
}

export function ExperienceRow({ experience, index }: ExperienceRowProps) {
  const whatsappUrl = buildWhatsAppUrl(experience.whatsappMessage);
  const indexLabel = String(index + 1).padStart(2, '0');
  const reverse = index % 2 === 1;

  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center rounded-[36px] bg-white p-5 sm:p-7 lg:p-9 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      <div
        className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <MediaSlot
          asset={experience.image}
          aspectClass="aspect-[4/3]"
          radiusClass="rounded-[28px]"
          hoverZoom
        />
      </div>

      <div
        className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className="max-w-[46ch]">
          <p className="eyebrow-label tabular-nums mb-3">{indexLabel}</p>

          <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] text-[#3F5A4B] leading-[1.3] mb-4">
            {experience.title}
          </h3>

          <p className="text-[14.5px] sm:text-[15px] text-[#7A8A80] leading-[1.8] mb-7">
            {experience.description}
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-6 py-2.5 whitespace-nowrap"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight
              size={14}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
