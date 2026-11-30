import { FacilityConfig } from '../config/site';

interface FacilityListProps {
  items: FacilityConfig[];
}

export function FacilityList({ items }: FacilityListProps) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
      {items.map((facility, idx) => (
        <li
          key={facility.id}
          className="rounded-[28px] bg-white p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
        >
          <span className="inline-block text-[11px] font-semibold tracking-[0.2em] text-[#6F8F7A] tabular-nums mb-3">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <h3 className="text-[15px] font-semibold uppercase tracking-[0.08em] text-[#3F5A4B] mb-2">
            {facility.name}
          </h3>
          <p className="text-[14px] text-[#7A8A80] leading-[1.8]">
            {facility.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}
