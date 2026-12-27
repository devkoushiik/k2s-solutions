"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function AsteriskMark({
  className = "size-6",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 3V37M3 20H37M8 8L32 32M32 8L8 32"
        stroke={color}
        strokeWidth="5.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleStar({
  className = "size-3.5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5C12.9 7.8 16.2 11.1 22.5 12C16.2 12.9 12.9 16.2 12 22.5C11.1 16.2 7.8 12.9 1.5 12C7.8 11.1 11.1 7.8 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function MultiPetalFlower({
  className = "size-20",
  color = "currentColor",
  centerColor,
}: {
  className?: string;
  color?: string;
  centerColor?: string;
}) {
  const petals = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="22"
          rx="9.5"
          ry="21"
          fill={color}
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="14" fill={centerColor ?? "transparent"} />
    </svg>
  );
}

export function StarburstBadge({
  className = "size-20",
  color = "currentColor",
  points = 12,
}: {
  className?: string;
  color?: string;
  points?: number;
}) {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 48 : 35;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    coords.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon points={coords.join(" ")} fill={color} />
    </svg>
  );
}

export function CloverShape({
  className = "size-20",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="34" cy="34" r="24" fill={color} />
      <circle cx="66" cy="34" r="24" fill={color} />
      <circle cx="34" cy="66" r="24" fill={color} />
      <circle cx="66" cy="66" r="24" fill={color} />
      <rect x="28" y="28" width="44" height="44" fill={color} />
    </svg>
  );
}

export function SmileySticker({
  variant = "clover",
  color = "#ff5a3c",
  faceColor = "#17143a",
  className = "size-20",
}: {
  variant?: "clover" | "circle" | "burst";
  color?: string;
  faceColor?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      {variant === "clover" && <CloverShape className="size-full" color={color} />}
      {variant === "burst" && <StarburstBadge className="size-full" color={color} points={10} />}
      {variant === "circle" && (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full">
          <circle cx="50" cy="50" r="46" fill={color} />
        </svg>
      )}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <ellipse cx="40" cy="43" rx="3.5" ry="6" fill={faceColor} />
        <ellipse cx="60" cy="43" rx="3.5" ry="6" fill={faceColor} />
        <path
          d="M36 57C40 65 60 65 64 57"
          stroke={faceColor}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function WavyDivider({
  topColor,
  bottomColor,
  flip = false,
  className,
}: {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative -my-px h-16 w-full overflow-hidden leading-none sm:h-24 lg:h-[112px]",
        flip && "scale-x-[-1]",
        className
      )}
      style={{ backgroundColor: topColor }}
    >
      <div className="animate-k2a-wave flex h-full w-[200%]">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="block h-[calc(100%+2px)] w-1/2 shrink-0"
        >
          <path
            d="M0 80 C360 132 360 132 720 80 C1080 28 1080 28 1440 80 L1440 160 L0 160 Z"
            fill={bottomColor}
          />
        </svg>
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="block h-[calc(100%+2px)] w-1/2 shrink-0"
        >
          <path
            d="M0 80 C360 132 360 132 720 80 C1080 28 1080 28 1440 80 L1440 160 L0 160 Z"
            fill={bottomColor}
          />
        </svg>
      </div>
    </div>
  );
}

export function EyebrowLabel({
  children,
  tone = "dark",
  starColor,
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  starColor?: string;
  className?: string;
}) {
  const defaultStar = tone === "light" ? "#bfff0a" : "#5546ff";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] sm:text-[14px]",
        tone === "light" ? "text-white" : "text-[#17143a]",
        className
      )}
    >
      <SparkleStar
        className="animate-k2a-spin size-4 shrink-0"
        color={starColor ?? defaultStar}
      />
      <span>{children}</span>
    </div>
  );
}

export function K2APillButton({
  href,
  children,
  variant = "lime",
  className,
  onClick,
  type = "button",
  disabled = false,
}: {
  href?: string;
  children: ReactNode;
  variant?: "lime" | "white" | "ink";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const styles = {
    lime: {
      button: "bg-[#bfff0a] text-[#17143a] hover:bg-[#d2ff4d]",
      circle: "bg-[#17143a] text-[#bfff0a]",
    },
    white: {
      button: "bg-white text-[#17143a] hover:bg-[#f4f2ff]",
      circle: "bg-[#17143a] text-white",
    },
    ink: {
      button: "bg-[#17143a] text-white hover:bg-[#25205c]",
      circle: "bg-[#bfff0a] text-[#17143a]",
    },
  }[variant];

  const classes = cn(
    "group inline-flex h-[56px] items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-[16px] font-bold leading-none tracking-[-0.01em] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    styles.button,
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45",
          styles.circle
        )}
      >
        <ArrowUpRight className="size-5" strokeWidth={2.2} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}

export function WordReveal({
  text,
  className,
  highlightWords,
  highlightClassName,
  highlightStyle,
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  highlightStyle?: CSSProperties;
  delay?: number;
  immediate?: boolean;
}) {
  const { ref, visible } = useScrollReveal<HTMLSpanElement>(immediate);
  const words = text.split(" ");
  const highlights = new Set((highlightWords ?? []).map((w) => w.toLowerCase()));

  return (
    <span ref={ref} className={cn("inline", className)}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase();
        const isHighlighted = highlights.has(clean);
        const wordDelay = `${Math.round((delay + idx * 0.045) * 1000)}ms`;

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              ...(isHighlighted ? highlightStyle : undefined),
              transitionDelay: visible ? wordDelay : "0ms",
            }}
            className={cn(
              "inline-block transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              idx < words.length - 1 && "mr-[0.22em]",
              visible
                ? "translate-y-0 rotate-0 opacity-100 blur-0"
                : "translate-y-5 rotate-[1.5deg] opacity-0 blur-[6px]",
              isHighlighted && highlightClassName
            )}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

export function MotionReveal({
  children,
  className,
  blur = false,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  blur?: boolean;
  delay?: number;
  immediate?: boolean;
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(immediate);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${Math.round(delay * 1000)}ms` : "0ms" }}
      className={cn(
        "transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible
          ? "translate-y-0 scale-100 opacity-100 blur-0"
          : blur
          ? "translate-y-5 opacity-0 blur-[6px]"
          : "translate-y-6 scale-[0.985] opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
