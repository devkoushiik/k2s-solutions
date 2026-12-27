import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/shared/page-hero";
import {
  EyebrowLabel,
  MotionReveal,
  MultiPetalFlower,
  SmileySticker,
  StarburstBadge,
} from "@/components/shared/k2a-shapes";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a website redesign or custom software project with K2A Solutions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            READY TO REDESIGN
            <br />
            <span className="text-[#bfff0a]">OR BUILD CUSTOM.</span>
          </>
        }
        subtitle="Have an outdated site, product overhaul, or custom application in mind? Tell us what you are building."
        leftSticker={
          <SmileySticker
            variant="clover"
            color="#ff7bca"
            faceColor="#17143a"
            className="size-20 -rotate-12"
          />
        }
        rightSticker={
          <StarburstBadge
            className="size-20 rotate-12"
            color="#ff5a3c"
            points={12}
          />
        }
      />

      <section className="bg-[#f4f2ff] py-14 sm:py-20">
        <div className="k2a-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Info + Tilted Status Card */}
            <MotionReveal className="flex flex-col items-start lg:col-span-5">
              <EyebrowLabel>Say hello</EyebrowLabel>

              <a
                href={`mailto:${SITE.email}`}
                className="mt-4 text-[28px] font-bold tracking-[-0.02em] text-[#17143a] underline decoration-[#17143a] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#5546ff] hover:decoration-[#5546ff] sm:text-[34px]"
              >
                {SITE.email}
              </a>

              <p className="mt-4 text-[15px] font-medium text-[#17143a]/75">
                Accepting redesign and custom software engagements worldwide.
              </p>

              {/* Tilted Dark Navy Current Status Card */}
              <div className="relative mt-10 w-full max-w-[420px] -rotate-2 overflow-hidden rounded-[28px] bg-[#17143a] p-7 text-white shadow-[0_18px_40px_rgba(23,20,58,0.18)] sm:p-8">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white/85">
                  <span className="size-2 rounded-full bg-[#bfff0a]" />
                  <span>Current status</span>
                </div>

                <p className="font-display mt-4 text-[40px] uppercase leading-[0.96] text-[#bfff0a] sm:text-[48px]">
                  OPEN FOR
                  <br />
                  NEW PROJECTS
                </p>

                <div className="mt-6">
                  <span className="inline-flex rounded-full border border-white/35 px-4 py-1.5 text-xs font-bold text-white tabular-nums">
                    {SITE.availability}
                  </span>
                </div>

                <MultiPetalFlower
                  className="animate-k2a-spin-slow pointer-events-none absolute -right-5 -bottom-5 size-28"
                  color="#ff7bca"
                  centerColor="#17143a"
                />
              </div>
            </MotionReveal>

            {/* Right Inquiry Form */}
            <MotionReveal delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
