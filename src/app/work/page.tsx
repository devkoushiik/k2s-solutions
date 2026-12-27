import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import {
  SmileySticker,
  SparkleStar,
  StarburstBadge,
} from "@/components/shared/k2a-shapes";
import { WorkCatalog } from "@/components/projects/work-catalog";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Template portfolio case studies illustrating website redesigns, custom web applications, UI/UX systems, and platform modernizations by K2A Solutions.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            SELECTED <span className="text-[#bfff0a]">WORK</span>
          </>
        }
        subtitle="Template case studies showcasing redesign engagements, custom web applications, portals, and scalable design systems."
        leftSticker={
          <StarburstBadge
            className="size-20 -rotate-12"
            color="#ff7bca"
            points={12}
          />
        }
        rightSticker={
          <div className="flex flex-col items-end gap-5">
            <SparkleStar className="size-8" color="#bfff0a" />
            <SmileySticker
              variant="clover"
              color="#ff5a3c"
              faceColor="#17143a"
              className="size-22 rotate-6"
            />
          </div>
        }
      />
      <WorkCatalog />
    </>
  );
}
