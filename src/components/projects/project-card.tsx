"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectCardTheme } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const THEME_MAP: Record<
  ProjectCardTheme,
  {
    card: string;
    muted: string;
    divider: string;
    arrowBg: string;
  }
> = {
  lime: {
    card: "bg-[#bfff0a] text-[#17143a]",
    muted: "text-[#17143a]/75",
    divider: "bg-[#17143a]/40",
    arrowBg: "bg-[#17143a] text-[#bfff0a]",
  },
  violet: {
    card: "bg-[#5546ff] text-white",
    muted: "text-white/95",
    divider: "bg-white/50",
    arrowBg: "bg-[#17143a] text-white",
  },
  cyan: {
    card: "bg-[#7fe3ff] text-[#17143a]",
    muted: "text-[#17143a]/85",
    divider: "bg-[#17143a]/40",
    arrowBg: "bg-[#17143a] text-[#7fe3ff]",
  },
  pink: {
    card: "bg-[#ff7bca] text-[#17143a]",
    muted: "text-[#17143a]/85",
    divider: "bg-[#17143a]/40",
    arrowBg: "bg-[#17143a] text-[#ff7bca]",
  },
  coral: {
    card: "bg-[#ff5a3c] text-white",
    muted: "text-white",
    divider: "bg-white/60",
    arrowBg: "bg-[#17143a] text-white",
  },
  yellow: {
    card: "bg-[#ffd426] text-[#17143a]",
    muted: "text-[#17143a]/85",
    divider: "bg-[#17143a]/40",
    arrowBg: "bg-[#17143a] text-[#ffd426]",
  },
  ink: {
    card: "bg-[#17143a] text-white",
    muted: "text-white/85",
    divider: "bg-white/40",
    arrowBg: "bg-[#bfff0a] text-[#17143a]",
  },
  lavender: {
    card: "bg-[#c9c4ff] text-[#17143a]",
    muted: "text-[#17143a]/85",
    divider: "bg-[#17143a]/40",
    arrowBg: "bg-[#17143a] text-white",
  },
};

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const styles = THEME_MAP[project.theme];
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "h-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-7 scale-[0.98] opacity-0"
      )}
    >
      <article className="h-full">
      <Link
        href={`/work/${project.slug}`}
        className={cn(
          "group flex h-full flex-col rounded-[28px] p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5546ff] sm:p-6",
          styles.card
        )}
      >
        {/* Top meta bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-display text-[28px] leading-none tabular-nums sm:text-[36px]">
              {project.number}
            </span>
            <span
              aria-hidden="true"
              className={cn("h-[2px] w-6 shrink-0", styles.divider)}
            />
            <span className={cn("truncate text-[14px] font-medium", styles.muted)}>
              {project.clientType}
            </span>
          </div>

          <span
            aria-hidden="true"
            className={cn(
              "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 sm:size-12",
              styles.arrowBg
            )}
          >
            <ArrowUpRight className="size-5" strokeWidth={2.2} />
          </span>
        </div>

        {/* Cover image */}
        <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-[#17143a] sm:h-[340px] sm:aspect-auto">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1488px) 50vw, 668px"
            className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>

        {/* Bottom title & disciplines */}
        <div className="mt-5">
          <h3 className="font-display text-[44px] uppercase leading-none tracking-[-0.005em] sm:text-[54px] lg:text-[60px]">
            {project.name}
          </h3>
          <p className={cn("mt-2.5 text-[14px] font-medium", styles.muted)}>
            {project.disciplines}
          </p>
        </div>
      </Link>
      </article>
    </div>
  );
}
