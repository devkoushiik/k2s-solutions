"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function YouCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  React.useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    update();

    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  React.useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 14);
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.85 }}
      transition={{ duration: 0.16 }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden rounded-full border-[1.5px] border-[#17143a] bg-[#bfff0a] px-3.5 py-1.5 text-[15px] font-extrabold leading-none text-[#17143a] shadow-[0_6px_18px_rgba(23,20,58,0.16)] md:block"
    >
      You
    </motion.div>
  );
}
