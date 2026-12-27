import type { Metadata } from "next";
import { PROCESS_STEPS, SERVICE_PILLARS } from "@/data/services";
import { PageHero } from "@/components/shared/page-hero";
import {
  EyebrowLabel,
  MotionReveal,
  MultiPetalFlower,
  SmileySticker,
  K2APillButton,
  WavyDivider,
} from "@/components/shared/k2a-shapes";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website redesigns, product UI/UX overhauls, custom web applications, and ongoing engineering services by K2A Solutions.",
  alternates: { canonical: "/services" },
};

const PILLAR_THEMES = {
  lime: {
    card: "bg-[#bfff0a] text-[#17143a]",
    pill: "border-[#17143a]/35 text-[#17143a]",
    num: "text-[#17143a]/55",
    center: "#bfff0a",
  },
  pink: {
    card: "bg-[#ff7bca] text-[#17143a]",
    pill: "border-[#17143a]/35 text-[#17143a]",
    num: "text-[#17143a]/55",
    center: "#ff7bca",
  },
  violet: {
    card: "bg-[#5546ff] text-white",
    pill: "border-white/35 text-white",
    num: "text-white/60",
    center: "#5546ff",
  },
  yellow: {
    card: "bg-[#ffd426] text-[#17143a]",
    pill: "border-[#17143a]/35 text-[#17143a]",
    num: "text-[#17143a]/55",
    center: "#ffd426",
  },
} as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            FROM FIRST AUDIT TO
            <br />
            <span className="text-[#bfff0a]">SHIPPED SOFTWARE.</span>
          </>
        }
        subtitle="We redesign aging websites and engineer custom applications that stay fast, clear, and easy to extend."
        leftSticker={
          <MultiPetalFlower
            className="size-20"
            color="#ff7bca"
            centerColor="#5546ff"
          />
        }
        rightSticker={
          <SmileySticker
            variant="circle"
            color="#7fe3ff"
            faceColor="#17143a"
            className="size-20 rotate-12"
          />
        }
      />

      {/* 4 Horizontal Colored Service Pillars */}
      <section className="bg-[#f4f2ff] py-14 sm:py-20">
        <div className="k2a-container flex flex-col gap-5">
          {SERVICE_PILLARS.map((pillar, index) => {
            const styles = PILLAR_THEMES[pillar.theme];
            return (
              <MotionReveal key={pillar.number} delay={index * 0.05}>
                <article
                  className={cn(
                    "group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] p-7 sm:p-10 lg:grid-cols-12",
                    styles.card
                  )}
                >
                  <div className="relative z-10 lg:col-span-5">
                    <span
                      className={cn(
                        "block text-xs font-bold tabular-nums",
                        styles.num
                      )}
                    >
                      {pillar.number}
                    </span>
                    <h2 className="font-display mt-2 text-[42px] uppercase leading-none sm:text-[54px]">
                      {pillar.title}
                    </h2>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-2 lg:col-span-6 lg:pr-10">
                    {pillar.deliverables.map((item) => (
                      <span
                        key={item}
                        className={cn(
                          "rounded-full border px-4 py-1.5 text-xs font-semibold sm:text-sm",
                          styles.pill
                        )}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <MultiPetalFlower
                    className="animate-k2a-spin-slow pointer-events-none absolute -right-7 -bottom-7 size-32 sm:size-36"
                    color={pillar.flowerColor}
                    centerColor={styles.center}
                  />
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* Process Band */}
      <section className="w-full">
        <WavyDivider topColor="#f4f2ff" bottomColor="#5546ff" />

        <div className="bg-[#5546ff] py-16 text-white sm:py-24">
          <div className="k2a-container">
            <MotionReveal blur className="flex flex-col items-center text-center">
              <EyebrowLabel tone="light">Process</EyebrowLabel>
              <h2 className="font-display mt-3 text-[40px] uppercase leading-[1.02] text-white sm:text-[58px] lg:text-[68px]">
                AUDIT → ARCHITECT → BUILD → LAUNCH
              </h2>
            </MotionReveal>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, index) => (
                <MotionReveal key={step.number} delay={index * 0.06}>
                  <article className="flex h-full min-h-[252px] flex-col justify-between rounded-[24px] border border-white/15 bg-[#4335e0]/85 p-7">
                    <span
                      className="font-display inline-flex size-12 items-center justify-center rounded-full text-[22px] leading-none tabular-nums"
                      style={{
                        backgroundColor: step.badgeColor,
                        color: step.badgeText,
                      }}
                    >
                      {step.number}
                    </span>

                    <div className="mt-8">
                      <h3 className="font-display text-[30px] uppercase leading-none text-white">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm font-medium leading-[1.55] text-white/80">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <K2APillButton href="/contact" variant="lime">
                Start a Project
              </K2APillButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
