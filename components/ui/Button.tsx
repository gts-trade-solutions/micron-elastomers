import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import Magnetic from "./Magnetic";

/**
 * Primary and secondary action. Renders a real <a> (via next/link) when given
 * an href and a real <button> otherwise, so keyboard and assistive-tech
 * behaviour is never faked.
 *
 * Primary actions are wrapped in Magnetic; secondary ones are not, so the
 * effect stays a signal rather than a tic.
 */

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center gap-3 px-6 py-4 text-sm font-semibold " +
  "tracking-tight transition-colors duration-fast ease-out-quart " +
  "motion-safe:transition-[background-color,color,border-color]";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink hover:bg-ink focus-visible:bg-ink",
  secondary:
    "border border-dim text-ink hover:border-accent hover:text-accent",
  ghost: "text-muted hover:text-accent",
};

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {/* Arrow nudges on hover. aria-hidden: it is decoration, and the label
          already says where the control goes. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-base ease-out-expo motion-safe:group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </>
  );
}

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Turn the magnetic lean off for a primary action. */
  magnetic?: boolean;
};

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
  magnetic,
  ...rest
}: ButtonProps & ComponentProps<typeof Link>) {
  const useMagnetic = magnetic ?? variant === "primary";

  const link = (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Inner>{children}</Inner>
    </Link>
  );

  return useMagnetic ? <Magnetic>{link}</Magnetic> : link;
}

export function Button({
  children,
  variant = "primary",
  className = "",
  magnetic,
  ...rest
}: ButtonProps & ComponentProps<"button">) {
  const useMagnetic = magnetic ?? variant === "primary";

  const button = (
    <button
      className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}
    >
      <Inner>{children}</Inner>
    </button>
  );

  return useMagnetic ? <Magnetic>{button}</Magnetic> : button;
}
