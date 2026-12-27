"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { YouCursor } from "@/components/shared/you-cursor";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <YouCursor />
    </MotionConfig>
  );
}
