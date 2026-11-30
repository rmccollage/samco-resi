import { Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';

export function MobileActionBar() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.hero.whatsappPrefill);
  const primaryPhone = siteConfig.phones[0];

  return (
    <div
      aria-label="Quick contact bar"
      className="fixed bottom-3 inset-x-0 z-30 md:hidden px-4 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto flex max-w-[460px] items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md p-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        {primaryPhone && (
          <a
            href={`tel:${primaryPhone.e164}`}
            aria-label={`Call +91 ${primaryPhone.display}`}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#EEF1EE] px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3F5A4B] whitespace-nowrap"
          >
            <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Call</span>
          </a>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill-sage flex flex-1 min-h-[46px] items-center justify-center px-5 whitespace-nowrap"
        >
          {siteConfig.hero.secondaryCtaLabel}
        </a>
      </div>
    </div>
  );
}
