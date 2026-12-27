"use client";

import type { CSSProperties } from "react";
import { BarChart3, Crown, Heart, MousePointer2, Zap } from "lucide-react";
import {
  EyebrowLabel,
  MotionReveal,
  StarburstBadge,
  WordReveal,
} from "@/components/shared/k2a-shapes";

export function Introduction() {
  return (
    <section className="bg-[#f4f2ff] py-16 sm:py-24">
      <div className="k2a-container flex flex-col items-center text-center">
        <div className="flex flex-col items-center">
          <EyebrowLabel>Overview</EyebrowLabel>
          <h2 className="mt-5 max-w-[980px] text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#17143a] sm:text-[52px] lg:text-[64px]">
            <WordReveal
              text="We turn outdated systems into"
              highlightWords={["systems"]}
              highlightClassName="rounded-2xl bg-[#bfff0a] px-3.5 py-0.5 text-[#17143a]"
            />
            <br />
            <WordReveal text="software teams rely on." delay={0.18} />
          </h2>
          <MotionReveal delay={0.12}>
            <p className="mt-6 max-w-[640px] text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-[#17143a] sm:text-[20px]">
              We partner with businesses to replace slow, cluttered sites with
              modern redesigns and custom web applications built for daily work.
            </p>
          </MotionReveal>
        </div>

        {/* 5 huge playful icon stickers matching live 200px scale + smooth float + hover pop */}
        <MotionReveal
          delay={0.14}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:mt-16 sm:gap-6 lg:gap-7"
        >
          {/* 1. Pink cursor rounded square */}
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-105">
            <div
              style={{ "--float-r": "-6deg" } as CSSProperties}
              className="animate-k2a-float flex size-[104px] items-center justify-center rounded-[28px] border-[2.5px] border-[#17143a] bg-[#ff7bca] text-[#17143a] sm:size-[144px] lg:size-[184px] lg:rounded-[38px] xl:size-[196px]"
            >
              <MousePointer2
                className="size-10 fill-[#17143a] sm:size-14 lg:size-18"
                strokeWidth={2}
              />
            </div>
          </div>

          {/* 2. Lime heart rounded square */}
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-105">
            <div
              style={
                {
                  "--float-r": "4deg",
                  animationDelay: "0.4s",
                } as CSSProperties
              }
              className="animate-k2a-float-alt flex size-[104px] items-center justify-center rounded-[28px] border-[2.5px] border-[#17143a] bg-[#bfff0a] text-[#17143a] sm:size-[144px] lg:size-[184px] lg:rounded-[38px] xl:size-[196px]"
            >
              <Heart
                className="size-10 fill-[#17143a] sm:size-14 lg:size-18"
                strokeWidth={2}
              />
            </div>
          </div>

          {/* 3. Coral chart circle */}
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-105">
            <div
              style={
                {
                  "--float-r": "-2deg",
                  animationDelay: "0.8s",
                } as CSSProperties
              }
              className="animate-k2a-float flex size-[104px] items-center justify-center rounded-full border-[2.5px] border-[#17143a] bg-[#ff5a3c] text-[#17143a] sm:size-[144px] lg:size-[184px] xl:size-[196px]"
            >
              <BarChart3
                className="size-10 sm:size-14 lg:size-18"
                strokeWidth={2.5}
              />
            </div>
          </div>

          {/* 4. Cyan starburst crown */}
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-105">
            <div
              style={
                {
                  "--float-r": "5deg",
                  animationDelay: "0.5s",
                } as CSSProperties
              }
              className="animate-k2a-float-alt relative flex size-[114px] items-center justify-center text-[#17143a] sm:size-[156px] lg:size-[198px] xl:size-[210px]"
            >
              <StarburstBadge
                className="absolute inset-0 size-full"
                color="#17143a"
                points={10}
              />
              <StarburstBadge
                className="absolute inset-[3px] size-[calc(100%-6px)]"
                color="#7fe3ff"
                points={10}
              />
              <Crown
                className="relative z-10 size-10 fill-[#17143a] sm:size-14 lg:size-17"
                strokeWidth={2}
              />
            </div>
          </div>

          {/* 5. Yellow seal lightning */}
          <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-105">
            <div
              style={
                {
                  "--float-r": "-4deg",
                  animationDelay: "1.0s",
                } as CSSProperties
              }
              className="animate-k2a-float relative flex size-[114px] items-center justify-center text-[#17143a] sm:size-[156px] lg:size-[198px] xl:size-[210px]"
            >
              <StarburstBadge
                className="absolute inset-0 size-full"
                color="#17143a"
                points={10}
              />
              <StarburstBadge
                className="absolute inset-[3px] size-[calc(100%-6px)]"
                color="#ffd426"
                points={10}
              />
              <Zap
                className="relative z-10 size-10 fill-[#17143a] sm:size-14 lg:size-17"
                strokeWidth={2}
              />
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
