import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import {
  EyebrowLabel,
  MotionReveal,
  K2APillButton,
  WordReveal,
} from "@/components/shared/k2a-shapes";

export function SelectedWork() {
  const featured = PROJECTS.filter((p) => p.featuredOnHome);

  return (
    <section className="bg-[#f4f2ff] pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="k2a-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <EyebrowLabel>Selected work</EyebrowLabel>
            <h2 className="font-display mt-3 text-[52px] uppercase leading-[0.98] text-[#17143a] sm:text-[74px] lg:text-[96px]">
              <WordReveal text="SELECTED PROJECTS" />
            </h2>
          </div>

          <MotionReveal
            delay={0.08}
            className="flex flex-col items-start gap-5 md:max-w-[400px]"
          >
            <p className="text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-[#17143a] sm:text-[20px]">
              Representative redesigns, custom web applications, and digital
              systems showing how K2A Solutions delivers software.
            </p>
            <K2APillButton href="/work" variant="ink">
              View All Work
            </K2APillButton>
          </MotionReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
