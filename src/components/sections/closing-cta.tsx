"use client";

import type { CSSProperties } from "react";
import {
  MotionReveal,
  SmileySticker,
  SparkleStar,
  K2APillButton,
  WavyDivider,
  WordReveal,
} from "@/components/shared/k2a-shapes";

const OUTER_PATH =
  "path('M -620 0 A 620 195 0 1 0 620 0 A 620 195 0 1 0 -620 0')";
const INNER_PATH =
  "path('M -470 0 A 470 145 0 1 0 470 0 A 470 145 0 1 0 -470 0')";

export function ClosingCta() {
  return (
    <section className="w-full">
      <WavyDivider topColor="#f4f2ff" bottomColor="#5546ff" flip />

      <div className="relative overflow-hidden bg-[#5546ff] py-20 text-white sm:py-28 lg:py-32">
        {/* Orbital rings backdrop + 3 continuously orbiting planets via GPU CSS offset-path */}
        <svg
          viewBox="0 0 1440 500"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {/* Outer solid tilted orbit */}
          <g transform="translate(720 250) rotate(-8)">
            <ellipse
              cx="0"
              cy="0"
              rx="620"
              ry="195"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.4"
            />
            <circle
              cx="0"
              cy="0"
              r="11"
              fill="#bfff0a"
              className="animate-k2a-orbit"
              style={{ offsetPath: OUTER_PATH } as CSSProperties}
            />
            <circle
              cx="0"
              cy="0"
              r="9"
              fill="#7fe3ff"
              className="animate-k2a-orbit"
              style={
                {
                  offsetPath: OUTER_PATH,
                  animationDelay: "-9s",
                } as CSSProperties
              }
            />
          </g>

          {/* Inner dashed tilted orbit */}
          <g transform="translate(720 250) rotate(6)">
            <ellipse
              cx="0"
              cy="0"
              rx="470"
              ry="145"
              stroke="rgba(255,255,255,0.26)"
              strokeDasharray="6 7"
              strokeWidth="1.4"
            />
            <circle
              cx="0"
              cy="0"
              r="9"
              fill="#ffd426"
              className="animate-k2a-orbit-fast"
              style={
                {
                  offsetPath: INNER_PATH,
                  animationDelay: "-4s",
                } as CSSProperties
              }
            />
          </g>
        </svg>

        {/* Continuously rotating pink sparkle */}
        <SparkleStar
          className="animate-k2a-spin pointer-events-none absolute top-14 left-[7%] size-12 sm:size-16"
          color="#ff7bca"
        />

        {/* Continuously bobbing & rocking coral smiley clover */}
        <div className="absolute right-[5%] bottom-8 hidden sm:block md:right-[8%]">
          <div
            style={{ "--float-r": "6deg" } as CSSProperties}
            className="animate-k2a-float transition-transform duration-300 hover:scale-108"
          >
            <SmileySticker
              variant="clover"
              color="#ff5a3c"
              faceColor="#17143a"
              className="size-28 lg:size-34"
            />
          </div>
        </div>

        <div className="k2a-container relative z-10 flex flex-col items-center text-center">
          <div className="flex flex-col items-center">
            <h2 className="font-display text-[52px] uppercase leading-[0.98] tracking-[-0.005em] text-white sm:text-[84px] lg:text-[110px] xl:text-[124px]">
              <span className="block">
                <WordReveal text="PLANNING A REDESIGN?" />
              </span>
              <span className="block text-[#bfff0a]">
                <WordReveal text="LET’S BUILD IT RIGHT." delay={0.14} />
              </span>
            </h2>
            <MotionReveal delay={0.14} className="flex flex-col items-center">
              <p className="mt-6 max-w-[46ch] text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-white/95 sm:text-[20px]">
                Share your site, workflow, or custom application idea and our
                team will outline a clear next step.
              </p>
              <div className="mt-8">
                <K2APillButton href="/contact" variant="lime">
                  Start a Project
                </K2APillButton>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
