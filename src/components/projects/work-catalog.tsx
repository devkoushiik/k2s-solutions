"use client";

import * as React from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";

export function WorkCatalog() {
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectCategory>("All");

  const filtered = React.useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section className="bg-[#f4f2ff] pt-10 pb-20 sm:pt-14 sm:pb-28">
      <div className="k2a-container">
        {/* Category filter pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-5 py-2 text-xs font-bold tracking-[-0.01em] transition-[background-color,color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-sm",
                  active
                    ? "border-[#17143a] bg-[#17143a] text-white"
                    : "border-[#17143a]/30 bg-transparent text-[#17143a] hover:border-[#17143a] hover:bg-white/70"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-column project grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
