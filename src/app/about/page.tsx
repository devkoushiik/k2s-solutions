import type { Metadata } from "next";
import Image from "next/image";
import {
  ABOUT_STATS,
  EXPERIENCE_TIMELINE,
  WORK_PRINCIPLES,
} from "@/data/services";
import { PageHero } from "@/components/shared/page-hero";
import {
  EyebrowLabel,
  MotionReveal,
  MultiPetalFlower,
  SmileySticker,
  StarburstBadge,
  K2APillButton,
  WavyDivider,
} from "@/components/shared/k2a-shapes";

export const metadata: Metadata = {
  title: "About",
  description:
    "K2A Solutions is a redesign and custom software studio helping teams modernize outdated websites and build tailored web applications.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            SOFTWARE AND REDESIGNS
            <br />
            BUILT TO FEEL
            <br />
            <span className="text-[#bfff0a]">STRAIGHTFORWARD.</span>
          </>
        }
        subtitle="We replace friction and legacy clutter with clear interfaces and dependable custom applications."
        leftSticker={
          <SmileySticker
            variant="burst"
            color="#ff7bca"
            faceColor="#17143a"
            className="size-20 -rotate-12"
          />
        }
        rightSticker={
          <MultiPetalFlower
            className="size-20"
            color="#ff5a3c"
            centerColor="#5546ff"
          />
        }
      />

      {/* Bio + Portrait */}
      <section className="bg-[#f4f2ff] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="k2a-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Tilted portrait with lime starburst */}
            <MotionReveal className="relative mx-auto w-full max-w-[440px] lg:col-span-5">
              <StarburstBadge
                className="animate-k2a-spin-slow pointer-events-none absolute -top-8 -right-6 z-0 size-28"
                color="#bfff0a"
                points={12}
              />
              <div className="relative z-10 aspect-[468/562] w-full -rotate-2 overflow-hidden rounded-[32px] border-2 border-[#17143a] bg-[#0f2d24]">
                <Image
                  src="/assets/images/k2a-ceo.jpg"
                  alt="CEO of K2A Solutions"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="object-cover object-top"
                />
              </div>
              <span className="absolute right-4 -bottom-3 z-20 rounded-full bg-[#17143a] px-4 py-1.5 text-xs font-bold text-white">
                Founder &amp; CEO · K2A
              </span>
            </MotionReveal>

            {/* Bio copy */}
            <MotionReveal delay={0.08} className="lg:col-span-7 lg:pl-8">
              <EyebrowLabel>About K2A Solutions</EyebrowLabel>
              <h2 className="mt-4 text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-[#17143a] sm:text-[38px]">
                We help businesses redesign outdated websites and build custom
                software applications tailored to how their teams operate.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[15px] font-medium leading-[1.6] text-[#17143a]/75 sm:text-base">
                K2A Solutions works directly with founders, operations leads,
                and product teams — combining structured UI/UX redesign with
                clean, maintainable full-stack engineering.
              </p>
              <div className="mt-8">
                <K2APillButton href="/contact" variant="ink">
                  Start a Project
                </K2APillButton>
              </div>
            </MotionReveal>
          </div>

          {/* 4 Tilted Stat Cards */}
          <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STATS.map((stat, index) => (
              <MotionReveal key={stat.label} delay={index * 0.06}>
                <div
                  className="flex min-h-[196px] flex-col justify-between rounded-[28px] p-7 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0"
                  style={{
                    backgroundColor: stat.bg,
                    color: stat.text,
                    transform: `rotate(${stat.rotate})`,
                  }}
                >
                  <span className="font-display text-[68px] leading-none tabular-nums sm:text-[78px]">
                    {stat.value}
                  </span>
                  <span className="mt-4 text-sm font-bold opacity-85">
                    {stat.label}
                  </span>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="bg-[#f4f2ff] py-16 sm:py-24">
        <div className="k2a-container">
          <MotionReveal blur>
            <EyebrowLabel>Delivery</EyebrowLabel>
            <h2 className="font-display mt-3 text-[52px] uppercase leading-none text-[#17143a] sm:text-[68px]">
              HOW ENGAGEMENTS RUN
            </h2>
          </MotionReveal>

          <div className="mt-10 divide-y divide-[#17143a]/25 border-t border-b border-[#17143a]/25">
            {EXPERIENCE_TIMELINE.map((item) => (
              <MotionReveal
                key={item.period}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 sm:py-10"
              >
                <div className="md:col-span-4">
                  <span className="font-display text-[28px] uppercase leading-none text-[#5546ff] tabular-nums sm:text-[34px]">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#17143a] sm:text-[28px]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 max-w-[52ch] text-[15px] font-medium leading-[1.6] text-[#17143a]/75">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles on Violet Band */}
      <section className="w-full">
        <WavyDivider topColor="#f4f2ff" bottomColor="#5546ff" />

        <div className="bg-[#5546ff] py-16 text-white sm:py-24">
          <div className="k2a-container">
            <MotionReveal blur className="flex flex-col items-center text-center">
              <EyebrowLabel tone="light">Principles</EyebrowLabel>
              <h2 className="font-display mt-3 text-[52px] uppercase leading-none text-white sm:text-[72px]">
                HOW WE WORK
              </h2>
            </MotionReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {WORK_PRINCIPLES.map((principle, index) => (
                <MotionReveal key={principle.number} delay={index * 0.06}>
                  <article
                    className="flex min-h-[250px] flex-col justify-between rounded-[28px] p-8 sm:p-10"
                    style={{
                      backgroundColor: principle.bg,
                      color: principle.text,
                    }}
                  >
                    <span className="font-display text-[64px] leading-none tabular-nums sm:text-[76px]">
                      {principle.number}
                    </span>
                    <div className="mt-8">
                      <h3 className="font-display text-[30px] uppercase leading-none sm:text-[36px]">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium opacity-85 sm:text-base">
                        {principle.description}
                      </p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
