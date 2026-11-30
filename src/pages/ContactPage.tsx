import { Facebook, Instagram, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppUrl, siteConfig } from '../config/site';

export function ContactPage() {
  const { channels, contactSection, phones } = siteConfig;

  return (
    <div className="bg-[#F7F8F6] pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:items-start">
          {/* Block A: Eyebrow, Heading, Subtext, Primary WhatsApp pill, Phone pills */}
          <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-7">
            <div>
              <p className="eyebrow-label mb-3.5">{contactSection.eyebrow}</p>
              <h1 className="heading-sage text-[clamp(1.75rem,3.4vw,2.6rem)] uppercase mb-4">
                {contactSection.heading}
              </h1>
              <p className="text-[14.5px] sm:text-[15px] text-[#7A8A80] leading-[1.8] max-w-[44ch]">
                {contactSection.subtext}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl(undefined, 0)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-sage inline-flex w-full sm:w-auto lg:w-full min-h-[52px] items-center justify-center px-8 py-3 whitespace-nowrap"
              >
                {contactSection.whatsappLabel}
              </a>
              <p className="text-[13px] text-[#7A8A80] pl-1">
                {contactSection.whatsappSubtext}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  className="btn-pill-white inline-flex min-h-[48px] items-center gap-2 px-5 py-2.5 tabular-nums"
                >
                  <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>+91 {phone.display}</span>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Block B: White rounded enquiry form card with soft shadow */}
          <Reveal
            delayMs={80}
            className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:self-start"
          >
            <div className="rounded-[36px] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
              <ContactForm />
            </div>
          </Reveal>

          {/* Block C: Address, Rounded Map card, Social links, Closing line */}
          <Reveal
            delayMs={120}
            className="lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-5"
          >
            <p className="text-[14px] font-medium text-[#3F5A4B] leading-[1.7]">
              {contactSection.address}
            </p>

            <div className="rounded-[32px] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#EEF1EE]">
                <iframe
                  src={channels.googleMapsEmbedUrl}
                  title="Map showing SAMCO RESIDENCY in Munnar, Idukki, Kerala, India"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 block"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <a
                href={channels.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-white inline-flex min-h-[46px] items-center px-5 py-2 whitespace-nowrap"
              >
                {contactSection.mapLinkLabel}
              </a>

              <div className="flex flex-wrap items-center gap-4">
                {channels.instagramUrl && (
                  <a
                    href={channels.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium text-[#7A8A80] hover:text-[#3F5A4B] transition-colors duration-150"
                  >
                    <Instagram size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
                {channels.facebookUrl && (
                  <a
                    href={channels.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium text-[#7A8A80] hover:text-[#3F5A4B] transition-colors duration-150"
                  >
                    <Facebook size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-[13.5px] text-[#7A8A80] leading-[1.8]">
              {contactSection.closingLine}
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
