import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getJournalBySlug, JOURNAL_ARTICLES } from "@/data/journal";
import {
  MotionReveal,
  K2APillButton,
  WavyDivider,
} from "@/components/shared/k2a-shapes";
import { ArticleCard } from "@/components/journal/article-card";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} — K2A Solutions`,
      description: article.excerpt,
      images: [{ url: article.coverImage }],
    },
    alternates: { canonical: `/journal/${article.slug}` },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <>
      {/* Violet Article Hero */}
      <section className="relative overflow-hidden bg-[#5546ff] pt-[112px] text-white md:pt-[140px]">
        <div className="k2a-container pb-14 text-center md:pb-20">
          <div className="mx-auto flex max-w-[820px] flex-col items-center">
            <span
              className="rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-[0.06em]"
              style={{
                backgroundColor: article.badgeColor,
                color: article.badgeText,
              }}
            >
              {article.category}
            </span>

            <h1 className="font-display mt-5 text-[46px] uppercase leading-[0.95] tracking-[-0.01em] text-white sm:text-[68px] lg:text-[80px]">
              {article.title}
            </h1>

            <p className="mt-5 max-w-[46ch] text-[15px] font-medium leading-[1.55] text-white/90 sm:text-base">
              {article.excerpt}
            </p>

            <p className="mt-4 text-xs font-medium text-white/75 tabular-nums">
              {article.date} • {article.readTime}
            </p>
          </div>
        </div>

        <WavyDivider topColor="#5546ff" bottomColor="#f4f2ff" />
      </section>

      {/* Cover Image + Prose + Keep Reading */}
      <article className="bg-[#f4f2ff] pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="k2a-container">
          <div className="relative mx-auto aspect-[16/9] max-w-[960px] overflow-hidden rounded-[28px] border-2 border-[#17143a] bg-[#17143a]">
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover object-center"
            />
          </div>

          {/* Editorial prose */}
          <div className="mx-auto mt-12 max-w-[660px] space-y-8 sm:mt-16">
            {article.sections.map((section) => (
              <MotionReveal key={section.heading} className="space-y-3.5">
                {section.level === "h2" ? (
                  <h2 className="text-[24px] font-bold leading-snug tracking-[-0.02em] text-[#17143a] sm:text-[28px]">
                    {section.heading}
                  </h2>
                ) : (
                  <h3 className="text-[20px] font-bold leading-snug tracking-[-0.015em] text-[#17143a] sm:text-[22px]">
                    {section.heading}
                  </h3>
                )}

                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] font-normal leading-[1.7] text-[#17143a]/80 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </MotionReveal>
            ))}
          </div>

          {/* Divider + Keep Reading */}
          <div className="mt-16 border-t border-[#17143a]/20 pt-14 sm:mt-20">
            <h2 className="font-display text-center text-[40px] uppercase leading-none text-[#17143a] sm:text-[52px]">
              KEEP READING
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <K2APillButton href="/journal" variant="ink">
                Back to Journal
              </K2APillButton>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
