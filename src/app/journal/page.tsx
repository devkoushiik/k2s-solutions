import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PageHero } from "@/components/shared/page-hero";
import {
  MotionReveal,
  SmileySticker,
  SparkleStar,
} from "@/components/shared/k2a-shapes";
import { ArticleCard } from "@/components/journal/article-card";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Practical notes from K2A Solutions on website redesigns, custom software engineering, UI systems, and modernization.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_ARTICLES;

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={
          <>
            NOTES ON REDESIGN
            <br />
            <span className="text-[#bfff0a]">&amp; ENGINEERING.</span>
          </>
        }
        subtitle="Practical guides on auditing legacy sites, simplifying product UI, and shipping custom applications."
        leftSticker={
          <SparkleStar className="size-12 -rotate-12" color="#ff7bca" />
        }
        rightSticker={
          <SmileySticker
            variant="burst"
            color="#ffd426"
            faceColor="#17143a"
            className="size-22 rotate-6"
          />
        }
      />

      <section className="bg-[#f4f2ff] pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div className="k2a-container flex flex-col gap-8">
          {/* Featured dark navy article card */}
          {featured && (
            <MotionReveal>
              <Link
                href={`/journal/${featured.slug}`}
                className="group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[32px] bg-[#17143a] p-5 text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-7 lg:grid-cols-12 lg:gap-10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#25205c] lg:col-span-6 lg:h-[380px] lg:aspect-auto">
                  <Image
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col items-start lg:col-span-6 lg:pr-6">
                  <span
                    className="rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: featured.badgeColor,
                      color: featured.badgeText,
                    }}
                  >
                    {featured.category}
                  </span>

                  <h2 className="font-display mt-5 text-[42px] uppercase leading-[0.96] text-white sm:text-[56px]">
                    {featured.title}
                  </h2>

                  <p className="mt-4 max-w-[40ch] text-[15px] font-medium leading-[1.55] text-white/75 sm:text-base">
                    {featured.excerpt}
                  </p>

                  <div className="mt-7 inline-flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#bfff0a] text-[#17143a] transition-transform duration-200 group-hover:scale-105">
                      <ArrowUpRight className="size-4.5" strokeWidth={2.2} />
                    </span>
                    <span className="text-sm font-bold text-white">
                      Read Article
                    </span>
                    <span className="text-xs text-white/55 tabular-nums">
                      • {featured.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </MotionReveal>
          )}

          {/* 2-column grid for remaining articles */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
