import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  labelledBy?: string;
  surface?: 'canvas' | 'panel' | 'stone' | 'forest' | 'white' | 'subtle';
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  labelledBy,
  surface = 'canvas',
  className = '',
  children,
}: SectionProps) {
  const isPanel =
    surface === 'panel' || surface === 'stone' || surface === 'subtle';

  if (isPanel) {
    return (
      <section
        id={id}
        aria-labelledby={labelledBy}
        className={`py-12 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-8 ${className}`}
      >
        <div className="mx-auto max-w-[1260px] rounded-[32px] sm:rounded-[40px] bg-[#EEF1EE] px-5 py-14 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-24 sm:py-28 lg:py-[112px] bg-[#F7F8F6] ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {children}
      </div>
    </section>
  );
}
