import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  getNextProject,
  getProjectBySlug,
  PROJECTS,
} from "@/data/projects";
import {
  EyebrowLabel,
  MotionReveal,
  SparkleStar,
  StarburstBadge,
  K2APillButton,
  WavyDivider,
} from "@/components/shared/k2a-shapes";
import { ProjectGallery } from "@/components/projects/project-gallery";

export function generateStaticParams() {
  return PROJECTS.flatMap((project) => [
    { slug: project.slug },
    ...(project.aliases ?? []).map((alias) => ({ slug: alias })),
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — ${project.clientType}`,
    description: project.overview,
    openGraph: {
      title: `${project.name} — K2A Solutions`,
      description: project.overview,
      images: [{ url: project.coverImage }],
    },
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      {/* Violet Project Hero */}
      <section className="relative overflow-hidden bg-[#5546ff] pt-[108px] text-white md:pt-[132px]">
        <div className="k2a-container relative z-10 pb-12 sm:pb-16">
          <StarburstBadge
            className="pointer-events-none absolute top-4 left-6 hidden size-16 md:block lg:left-14"
            color="#bfff0a"
            points={12}
          />
          <SparkleStar
            className="pointer-events-none absolute top-28 right-8 hidden size-12 md:block lg:right-16"
            color="#ff7bca"
          />

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-white/35 px-4 py-1 text-xs font-semibold text-white/95">
                {project.clientType}
              </span>
              <span className="rounded-full border border-white/35 px-3.5 py-1 text-xs font-semibold text-white/95 tabular-nums">
                {project.year}
              </span>
            </div>

            <h1 className="font-display mt-5 text-[64px] uppercase leading-[0.9] tracking-[-0.01em] text-white sm:text-[92px] lg:text-[116px]">
              {project.name}
            </h1>

            <p className="font-display mt-3 text-[26px] uppercase leading-[1.05] text-[#bfff0a] sm:text-[36px] lg:text-[42px]">
              {project.tagline}
            </p>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-white/85">
              {project.disciplines}
            </p>
          </div>

          {/* Full-width Hero Cover */}
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[28px] border-2 border-white/85 bg-[#17143a] shadow-[0_24px_50px_rgba(23,20,58,0.28)] sm:mt-12">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>
        </div>

        <WavyDivider topColor="#5546ff" bottomColor="#f4f2ff" />
      </section>

      {/* Case Study Content */}
      <section className="bg-[#f4f2ff] py-16 sm:py-24">
        <div className="k2a-container flex flex-col gap-16 sm:gap-20">
          {/* Overview */}
          <MotionReveal className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <EyebrowLabel>Overview</EyebrowLabel>
            </div>
            <div className="md:col-span-8">
              <p className="text-[24px] font-bold leading-[1.3] tracking-[-0.02em] text-[#17143a] sm:text-[32px]">
                {project.overview}
              </p>
            </div>
          </MotionReveal>

          {/* Challenge & Approach Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MotionReveal>
              <article className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#ff7bca] p-8 text-[#17143a] sm:p-10">
                <div>
                  <h2 className="font-display text-[42px] uppercase leading-none sm:text-[52px]">
                    THE CHALLENGE
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-[15px] font-medium leading-[1.6] text-[#17143a]/85 sm:text-base">
                    {project.challenge}
                  </p>
                </div>
                <StarburstBadge
                  className="pointer-events-none absolute -right-5 -bottom-5 size-28"
                  color="#ffffff"
                  points={12}
                />
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#bfff0a] p-8 text-[#17143a] sm:p-10">
                <div>
                  <h2 className="font-display text-[42px] uppercase leading-none sm:text-[52px]">
                    THE APPROACH
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-[15px] font-medium leading-[1.6] text-[#17143a]/85 sm:text-base">
                    {project.approach}
                  </p>
                </div>
                <StarburstBadge
                  className="pointer-events-none absolute -right-5 -bottom-5 size-28"
                  color="#17143a"
                  points={12}
                />
              </article>
            </MotionReveal>
          </div>

          {/* Deliverables */}
          <MotionReveal className="flex flex-col items-center text-center">
            <EyebrowLabel>Deliverables</EyebrowLabel>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#17143a]/25 bg-white px-5 py-2 text-sm font-bold text-[#17143a]"
                >
                  {item}
                </span>
              ))}
            </div>
          </MotionReveal>

          {/* 2-up Gallery */}
          <ProjectGallery
            images={project.galleryImages}
            alts={project.galleryAlts}
          />

          {/* Outcome Dark Card */}
          <MotionReveal>
            <div className="flex flex-col items-center rounded-[32px] bg-[#17143a] px-6 py-14 text-center text-white sm:px-14 sm:py-20">
              <EyebrowLabel tone="light" starColor="#bfff0a">
                The outcome
              </EyebrowLabel>
              <p className="mt-6 max-w-[26ch] text-[26px] font-bold leading-[1.24] tracking-[-0.02em] text-white sm:text-[38px]">
                {project.outcome}
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Next Project Band */}
      <section className="w-full">
        <WavyDivider topColor="#f4f2ff" bottomColor="#5546ff" flip />

        <div className="bg-[#5546ff] py-16 text-center text-white sm:py-24">
          <div className="k2a-container flex flex-col items-center">
            <EyebrowLabel tone="light">Next project</EyebrowLabel>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-4 inline-flex items-center gap-4 sm:gap-6"
            >
              <span className="font-display text-[64px] uppercase leading-none text-[#bfff0a] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] sm:text-[96px]">
                {nextProject.name}
              </span>
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#ff7bca] text-[#17143a] transition-transform duration-200 group-hover:translate-x-1.5 sm:size-18">
                <ArrowRight className="size-7" strokeWidth={2.2} />
              </span>
            </Link>

            <div className="mt-8">
              <K2APillButton href="/work" variant="white">
                View All Work
              </K2APillButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
