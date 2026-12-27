import { AsteriskMark, SparkleStar } from "@/components/shared/k2a-shapes";

const MARQUEE_ITEMS = [
  "WEBSITE REDESIGN",
  "CUSTOM SOFTWARE",
  "WEB APPLICATIONS",
  "PRODUCT UI/UX",
  "DESIGN SYSTEMS",
  "MODERNIZATION",
] as const;

function StripGroup() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
      {MARQUEE_ITEMS.map((item, idx) => (
        <div key={item} className="flex items-center gap-8 sm:gap-10">
          <span className="font-display text-[36px] uppercase leading-none tracking-[0.01em] text-[#17143a] sm:text-[48px] lg:text-[60px]">
            {item}
          </span>
          {idx % 2 === 0 ? (
            <AsteriskMark
              className="animate-k2a-spin size-7 shrink-0 sm:size-9 lg:size-11"
              color="#17143a"
            />
          ) : (
            <SparkleStar
              className="animate-k2a-spin size-7 shrink-0 sm:size-9 lg:size-11"
              color="#17143a"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-label="Core disciplines"
      className="w-full overflow-hidden bg-[#bfff0a] py-4 sm:py-5"
    >
      <div className="animate-k2a-marquee-reverse items-center">
        <StripGroup />
        <StripGroup />
      </div>
    </div>
  );
}
