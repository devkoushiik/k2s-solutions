import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { JournalArticle } from "@/data/journal";
import { MotionReveal } from "@/components/shared/k2a-shapes";

export function ArticleCard({
  article,
  priority = false,
}: {
  article: JournalArticle;
  priority?: boolean;
}) {
  return (
    <MotionReveal className="h-full">
      <Link
        href={`/journal/${article.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_6px_24px_rgba(23,20,58,0.05)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:p-5"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#17143a]">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1360px) 50vw, 600px"
            className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <span
            className="absolute top-3.5 left-3.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em]"
            style={{
              backgroundColor: article.badgeColor,
              color: article.badgeText,
            }}
          >
            {article.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between px-1 pt-5 pb-1">
          <div>
            <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#17143a] transition-colors group-hover:text-[#5546ff] sm:text-[24px]">
              {article.title}
            </h3>
            <p className="mt-2.5 text-sm font-medium leading-[1.55] text-[#17143a]/70">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#17143a]/10 pt-4">
            <span className="text-xs font-medium text-[#17143a]/55 tabular-nums">
              {article.readTime}
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#17143a]">
              <span>Read Article</span>
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#17143a] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3.5" strokeWidth={2.2} />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </MotionReveal>
  );
}
