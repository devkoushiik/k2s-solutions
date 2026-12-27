import type { ReactNode } from "react";
import {
  EyebrowLabel,
  MotionReveal,
  WavyDivider,
} from "@/components/shared/k2a-shapes";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  leftSticker?: ReactNode;
  rightSticker?: ReactNode;
  extra?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  leftSticker,
  rightSticker,
  extra,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#5546ff] pt-[108px] text-white md:pt-[136px]">
      <div className="k2a-container relative z-10 pb-14 text-center md:pb-20">
        {leftSticker && (
          <div
            aria-hidden="true"
            className="animate-k2a-float pointer-events-none absolute top-4 left-4 hidden sm:block md:left-12 lg:left-20"
          >
            {leftSticker}
          </div>
        )}

        {rightSticker && (
          <div
            aria-hidden="true"
            style={{ animationDelay: "0.7s" }}
            className="animate-k2a-float pointer-events-none absolute top-10 right-4 hidden sm:block md:right-12 lg:right-20"
          >
            {rightSticker}
          </div>
        )}

        <MotionReveal blur className="mx-auto flex max-w-[920px] flex-col items-center">
          <EyebrowLabel tone="light">{eyebrow}</EyebrowLabel>
          <h1 className="font-display mt-4 text-[50px] uppercase leading-[0.94] tracking-[-0.01em] text-white sm:text-[68px] lg:text-[86px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-[48ch] text-[15px] font-medium leading-[1.55] text-white/90 sm:text-base">
              {subtitle}
            </p>
          )}
          {extra}
        </MotionReveal>
      </div>

      <WavyDivider topColor="#5546ff" bottomColor="#f4f2ff" />
    </section>
  );
}
