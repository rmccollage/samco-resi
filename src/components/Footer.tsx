import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { Link } from '../lib/router';

export function Footer() {
  const { brand, footer, navLinks, phones } = siteConfig;
  const currentYear = new Date().getFullYear();
  const primaryPhone = phones[0];
  const whatsappHref = buildWhatsAppUrl(siteConfig.hero.whatsappPrefill);

  return (
    <footer className="bg-[#F7F8F6] px-3 sm:px-6 lg:px-8 pt-6 pb-24 md:pb-8">
      <div className="mx-auto max-w-[1260px] rounded-[32px] sm:rounded-[40px] bg-[#EEF1EE] px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
        {/* Minimal single-row contact & footer bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <Link
              to="/"
              className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#3F5A4B] hover:text-[#6F8F7A] transition-colors whitespace-nowrap"
            >
              {brand.name}
            </Link>
            <span className="text-[13px] text-[#7A8A80]">
              {footer.locationLine}
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="inline-flex min-h-[40px] items-center text-[12px] font-medium uppercase tracking-[0.12em] text-[#7A8A80] hover:text-[#3F5A4B] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.e164}`}
                className="btn-pill-white inline-flex min-h-[44px] items-center justify-center px-5 py-2 tabular-nums whitespace-nowrap"
              >
                +91 {primaryPhone.display}
              </a>
            )}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-sage inline-flex min-h-[44px] items-center justify-center px-5 py-2 whitespace-nowrap"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#7A8A80]/90">
          <p>
            &copy; {currentYear} {brand.name}. {footer.locationLine}.
          </p>
          <p>{siteConfig.guestInfo.replyHours}</p>
        </div>
      </div>
    </footer>
  );
}
