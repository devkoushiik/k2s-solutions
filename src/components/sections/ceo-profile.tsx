"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import {
  EyebrowLabel,
  MotionReveal,
  MultiPetalFlower,
  StarburstBadge,
  K2APillButton,
  WordReveal,
} from "@/components/shared/k2a-shapes";

export function CeoProfile() {
  return (
    <section className="overflow-x-clip bg-[#f4f2ff] py-20 sm:py-28">
      <div className="k2a-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Arched CEO Portrait + floating animated stickers */}
          <MotionReveal className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
            {/* Continuously rotating hot pink flower behind bottom-left */}
            <MultiPetalFlower
              className="animate-k2a-spin-slow pointer-events-none absolute -bottom-10 -left-10 z-0 size-28 sm:size-36"
              color="#ff7bca"
              centerColor="#f4f2ff"
            />

            {/* Main arched portrait */}
            <div className="relative z-10 aspect-[460/540] w-full overflow-hidden rounded-t-full rounded-b-[36px] border-2 border-[#17143a] bg-[#0f2d24]">
              <Image
                src="/assets/images/k2a-ceo.jpg"
                alt="CEO of K2A Solutions"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover object-top"
              />
            </div>

            {/* Top-right lime starburst: K2A Solutions */}
            <div className="absolute top-4 right-0 z-20 sm:-right-7">
              <div
                style={{ "--float-r": "5deg" } as CSSProperties}
                className="animate-k2a-float-alt relative flex size-[116px] items-center justify-center transition-transform duration-300 hover:scale-108 sm:size-[148px]"
              >
                <StarburstBadge
                  className="absolute inset-0 size-full"
                  color="#bfff0a"
                  points={12}
                />
                <span className="relative text-center text-[14px] font-extrabold leading-tight text-[#17143a] sm:text-[16px]">
                  K2A
                  <br />
                  Solutions
                </span>
              </div>
            </div>

            {/* Left-bottom dark pill: Founder & CEO */}
            <div className="absolute bottom-14 left-0 z-20 sm:-left-6">
              <div
                style={
                  {
                    "--float-r": "-3deg",
                    animationDelay: "0.6s",
                  } as CSSProperties
                }
                className="animate-k2a-float rounded-full bg-[#17143a] px-5 py-2.5 text-[14px] font-extrabold leading-none text-white shadow-md sm:text-[16px]"
              >
                Founder &amp; CEO
              </div>
            </div>
          </MotionReveal>

          {/* Right editorial bio */}
          <div className="lg:col-span-7 lg:pl-8">
            <EyebrowLabel>About K2A</EyebrowLabel>
            <h2 className="font-display mt-4 max-w-[26ch] text-[42px] uppercase leading-[1.0] text-[#17143a] sm:text-[52px] lg:text-[60px]">
              <WordReveal text="A STUDIO BUILT BETWEEN THOUGHTFUL REDESIGN AND SOLID ENGINEERING." />
            </h2>
            <MotionReveal delay={0.12}>
              <p className="mt-6 max-w-[52ch] text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-[#17143a] sm:text-[20px]">
                We combine product design, responsive frontend craft, and custom
                software development so every redesign looks sharp and every
                application performs reliably in production.
              </p>
              <div className="mt-8">
                <K2APillButton href="/about" variant="ink">
                  More About Us
                </K2APillButton>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
