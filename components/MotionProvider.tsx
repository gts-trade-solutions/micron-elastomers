"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Wraps the app so every animation honours the OS "reduce motion" setting.
 * With reducedMotion="user", Motion drops transform/layout animations and
 * keeps only opacity for users who asked for less movement.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
