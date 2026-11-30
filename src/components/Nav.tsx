import { type MouseEvent, useEffect, useState } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { Link, useRouter } from '../lib/router';

export function Nav() {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(siteConfig.hero.whatsappPrefill);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMenuOpen(false);
    if (path === href) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-4 sm:top-5 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-14 sm:h-[64px] max-w-[1180px] items-center justify-between gap-6 rounded-full bg-white/86 backdrop-blur-md px-5 sm:px-6 lg:px-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex min-h-[44px] items-center text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#3F5A4B] hover:text-[#6F8F7A] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {siteConfig.brand.name}
          </Link>

          {/* Center: Clean single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = path === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[12px] uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#EEF1EE] font-semibold text-[#3F5A4B]'
                      : 'font-medium text-[#7A8A80] hover:text-[#3F5A4B]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: WhatsApp pill + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-sage hidden sm:inline-flex min-h-[42px] items-center justify-center px-5 py-2 whitespace-nowrap shrink-0"
            >
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#3F5A4B] hover:bg-[#EEF1EE] transition-colors duration-200"
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-[1.5px] w-5 rounded-full bg-current transition-transform duration-200 ${
                    menuOpen ? 'top-[6px] rotate-45' : 'top-0.5'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-5 rounded-full bg-current transition-transform duration-200 ${
                    menuOpen ? 'top-[6px] -rotate-45' : 'bottom-0.5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Airy pale-sage mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 lg:hidden flex flex-col justify-between bg-[#F7F8F6] pt-28 pb-10 px-6 overflow-y-auto"
        >
          <nav aria-label="Mobile navigation links">
            <ul className="space-y-2">
              {[{ label: 'Home', href: '/' }, ...siteConfig.navLinks].map(
                (link) => {
                  const isActive = path === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[54px] items-center justify-between rounded-[24px] px-5 text-sm uppercase tracking-[0.14em] transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#EEF1EE] font-semibold text-[#3F5A4B]'
                            : 'font-medium text-[#7A8A80] hover:bg-white hover:text-[#3F5A4B]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#6F8F7A]"
                          />
                        )}
                      </Link>
                    </li>
                  );
                },
              )}
            </ul>
          </nav>

          <div className="pt-8 space-y-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-sage flex min-h-[52px] w-full items-center justify-center px-6"
            >
              {siteConfig.hero.secondaryCtaLabel}
            </a>
            <p className="text-center text-xs tracking-[0.06em] text-[#7A8A80]">
              {siteConfig.brand.fullAddress}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
