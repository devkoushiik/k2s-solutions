"use client";

import { HOME_EXPERTISE, type ExpertiseItem } from "@/data/services";
import {
  AsteriskMark,
  CloverShape,
  EyebrowLabel,
  MotionReveal,
  MultiPetalFlower,
  SparkleStar,
  StarburstBadge,
  WavyDivider,
  WordReveal,
} from "@/components/shared/k2a-shapes";
import { cn } from "@/lib/utils";

const CARD_THEMES: Record<
  ExpertiseItem["theme"],
  { bg: string; title: string; body: string; num: string }
> = {
  lime: {
    bg: "bg-[#bfff0a]",
    title: "text-[#17143a]",
    body: "text-[#17143a]/85",
    num: "text-[#17143a]/75",
  },
  pink: {
    bg: "bg-[#ff7bca]",
    title: "text-[#17143a]",
    body: "text-[#17143a]/85",
    num: "text-[#17143a]/75",
  },
  ink: {
    bg: "bg-[#17143a]",
    title: "text-white",
    body: "text-white/85",
    num: "text-white/75",
  },
  lavender: {
    bg: "bg-[#f4f2ff]",
    title: "text-[#17143a]",
    body: "text-[#17143a]/80",
    num: "text-[#17143a]/70",
  },
  coral: {
    bg: "bg-[#ff5a3c]",
    title: "text-white",
    body: "text-white",
    num: "text-white/95",
  },
  yellow: {
    bg: "bg-[#ffd426]",
    title: "text-[#17143a]",
    body: "text-[#17143a]/85",
    num: "text-[#17143a]/75",
  },
};

function CornerShape({ shape }: { shape: ExpertiseItem["shape"] }) {
  switch (shape) {
    case "flower-dark":
      return (
        <MultiPetalFlower
          className="animate-k2a-spin-slow size-32 sm:size-36 lg:size-42"
          color="#17143a"
          centerColor="#bfff0a"
        />
      );
    case "burst-white":
      return (
        <StarburstBadge
          className="animate-k2a-spin-slow size-32 sm:size-36 lg:size-42"
          color="#ffffff"
          points={12}
        />
      );
    case "clover-white":
      return (
        <CloverShape
          className="animate-k2a-spin-slow size-32 sm:size-36 lg:size-42"
          color="#ffffff"
        />
      );
    case "asterisk-violet":
      return (
        <AsteriskMark
          className="animate-k2a-spin-slow size-30 sm:size-34 lg:size-40"
          color="#5546ff"
        />
      );
    case "burst-lime":
      return (
        <StarburstBadge
          className="animate-k2a-spin-slow size-32 sm:size-36 lg:size-42"
          color="#bfff0a"
          points={10}
        />
      );
    case "diamond-pink":
      return (
        <SparkleStar
          className="animate-k2a-spin-slow size-32 sm:size-36 lg:size-42"
          color="#ff7bca"
        />
      );
  }
}

export function ServicesSection() {
  return (
    <section className="w-full">
      <WavyDivider topColor="#f4f2ff" bottomColor="#5546ff" />

      <div className="bg-[#5546ff] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="k2a-container">
          <div className="flex flex-col items-center text-center">
            <EyebrowLabel tone="light">Capabilities</EyebrowLabel>
            <h2 className="font-display mt-3 text-[56px] uppercase leading-[0.98] text-white sm:text-[78px] lg:text-[96px]">
              <WordReveal text="WHAT WE DO" />
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_EXPERTISE.map((item, idx) => {
              const t = CARD_THEMES[item.theme];
              return (
                <MotionReveal
                  key={item.number}
                  delay={(idx % 3) * 0.06}
                  className="h-full"
                >
                  <article
                    className={cn(
                      "group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] p-8 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:min-h-[380px] lg:min-h-[404px]",
                      t.bg
                    )}
                  >
                    <div>
                      <span
                        className={cn(
                          "block text-[14px] font-bold leading-tight tabular-nums",
                          t.num
                        )}
                      >
                        {item.number}
                      </span>
                      <h3
                        className={cn(
                          "mt-3.5 text-[28px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[32px] lg:text-[36px]",
                          t.title
                        )}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-3 max-w-[34ch] text-[15px] font-normal leading-[1.55] sm:text-[16px]",
                          t.body
                        )}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <CornerShape shape={item.shape} />
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
