import { ArrowRight } from 'lucide-react';
import { ExperienceRow } from '../components/ExperienceRow';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { siteConfig } from '../config/site';
import { Link } from '../lib/router';

export function ExperiencesPage() {
  const { experiencesSection } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Experiences"
        title={experiencesSection.heading}
        lead={experiencesSection.intro}
      />

      <Section id="experiences-list" surface="canvas">
        <div className="space-y-8 sm:space-y-10">
          {experiencesSection.items.map((experience, index) => (
            <Reveal key={experience.id}>
              <ExperienceRow experience={experience} index={index} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experiences-enquiry" surface="panel">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-[#3F5A4B] max-w-[40ch] leading-[1.45]">
              Want to combine your stay with local outings? Send your dates on
              our enquiry page.
            </p>
            <Link
              to="/contact"
              className="btn-pill-sage inline-flex self-start sm:self-auto min-h-[52px] items-center justify-center gap-2 px-8 py-3 whitespace-nowrap shrink-0"
            >
              <span>Contact and enquiry</span>
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
