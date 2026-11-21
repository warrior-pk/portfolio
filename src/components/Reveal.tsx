"use client";

import { motion } from "motion/react";
import { useMotionGate } from "@/lib/motion-gate";
import { useSectionMotion } from "@/lib/section-motion";
import { useOnceVisible } from "@/lib/use-once-visible";
import { MOTION_EASE } from "@/lib/motion-tokens";

/**
 * Reveal: the single scroll-entrance primitive. Plain fade-up (≤300ms),
 * once per mount, final state rendered immediately under reduced-motion.
 * Inside a pinned SiteSection the section context disables it, because the
 * scrub owns entrances; `disabled` remains an explicit opt-out.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  disabled = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  disabled?: boolean;
}) {
  const { motionOK } = useMotionGate();
  const { revealDisabled } = useSectionMotion();
  const { ref, visible } = useOnceVisible<HTMLDivElement>();
  const off = disabled || revealDisabled;

  if (!motionOK || off) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.3, delay, ease: [...MOTION_EASE] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
