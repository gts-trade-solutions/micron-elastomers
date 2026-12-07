"use client";

import { motion, type Variants } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "quiet";
type Size = "md" | "sm" | "none";

/**
 * Padding lives on the size map, never on BASE. Tailwind resolves conflicting
 * utilities by stylesheet order rather than by the order they appear in the
 * class string, so overlapping padding classes cannot be relied on to win.
 */
const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-[10px] text-sm font-semibold transition-colors duration-200 select-none";

const VARIANT_CLASS: Record<Variant, string> = {
  solid:
    "border border-accent bg-accent text-white hover:border-accent-dark hover:bg-accent-dark",
  outline:
    "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
  quiet: "border border-transparent text-accent hover:text-accent-dark",
};

const SIZE_CLASS: Record<Size, string> = {
  md: "px-6 py-3.5",
  sm: "px-4 py-2.5",
  none: "py-1",
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Root tracks hover so the arrow child can respond via variant propagation. */
const rootVariants: Variants = { rest: {}, hover: {} };

const arrowVariants: Variants = {
  rest: { x: 0 },
  hover: { x: 5, transition: { duration: 0.25, ease: EASE } },
};

function Arrow() {
  return (
    <motion.svg
      variants={arrowVariants}
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M0 5h14M10 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/** Motion props shared by both flavours: press scale plus hover propagation. */
const gestureProps = {
  variants: rootVariants,
  initial: "rest",
  animate: "rest",
  whileHover: "hover",
  whileFocus: "hover",
  whileTap: { scale: 0.97 },
  transition: { duration: 0.18, ease: EASE },
} as const;

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Show the nudging arrow. */
  arrow?: boolean;
  className?: string;
};

function resolveClass(variant: Variant, size: Size | undefined, extra: string) {
  const resolvedSize = size ?? (variant === "quiet" ? "none" : "md");
  return `${BASE} ${VARIANT_CLASS[variant]} ${SIZE_CLASS[resolvedSize]} ${extra}`;
}

type LinkProps = SharedProps &
  Omit<ComponentProps<typeof motion.a>, keyof SharedProps>;

/** Anchor flavour — used for in-page jumps, tel: and external links. */
export function ButtonLink({
  children,
  variant = "outline",
  size,
  arrow = true,
  className = "",
  ...rest
}: LinkProps) {
  return (
    <motion.a
      {...gestureProps}
      className={resolveClass(variant, size, className)}
      {...rest}
    >
      {children}
      {arrow ? <Arrow /> : null}
    </motion.a>
  );
}

type ActionProps = SharedProps &
  Omit<ComponentProps<typeof motion.button>, keyof SharedProps>;

/** <button> flavour — used for form submission. */
export function Button({
  children,
  variant = "solid",
  size,
  arrow = true,
  className = "",
  ...rest
}: ActionProps) {
  return (
    <motion.button
      {...gestureProps}
      className={resolveClass(variant, size, className)}
      {...rest}
    >
      {children}
      {arrow ? <Arrow /> : null}
    </motion.button>
  );
}
