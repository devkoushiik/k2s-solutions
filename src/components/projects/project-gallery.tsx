import Image from "next/image";
import { MotionReveal } from "@/components/shared/k2a-shapes";

interface ProjectGalleryProps {
  images: [string, string];
  alts: [string, string];
}

export function ProjectGallery({ images, alts }: ProjectGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <MotionReveal>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#17143a] shadow-[0_14px_34px_rgba(23,20,58,0.12)] md:-rotate-1">
          <Image
            src={images[0]}
            alt={alts[0]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </MotionReveal>

      <MotionReveal delay={0.08}>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#17143a] shadow-[0_14px_34px_rgba(23,20,58,0.12)] md:rotate-1">
          <Image
            src={images[1]}
            alt={alts[1]}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </MotionReveal>
    </div>
  );
}
