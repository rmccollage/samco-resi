interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: string;
}

export function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <section
      aria-labelledby="page-heading"
      className="bg-[#F7F8F6] pt-32 pb-8 sm:pt-36 sm:pb-12 lg:pt-40 lg:pb-14"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[32px] sm:rounded-[40px] bg-[#EEF1EE] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              {eyebrow ? (
                <p className="eyebrow-label mb-4">{eyebrow}</p>
              ) : null}
              <h1
                id="page-heading"
                className="heading-sage text-[clamp(1.75rem,3.6vw,2.75rem)] uppercase"
              >
                {title}
              </h1>
            </div>

            {lead ? (
              <div className="lg:col-span-5">
                <p className="max-w-[46ch] text-[14px] sm:text-[15px] leading-[1.8] text-[#7A8A80]">
                  {lead}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
