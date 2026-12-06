"use client";

import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "ghost";
  icon?: ReactNode;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** Magnetic pill button with a sliding fill on hover. Renders <a> or <button>. */
export function Button({ children, href, onClick, variant = "primary", icon, external, type = "button", disabled, className, ariaLabel }: Props) {
  const base = cn(
    "group relative inline-flex h-13 items-center gap-3 overflow-hidden rounded-full px-7 text-[0.95rem] font-medium tracking-tight transition-colors duration-500 disabled:opacity-50",
    variant === "primary"
      ? "bg-ink text-void"
      : "hairline bg-white/[0.02] text-ink hover:border-line-strong",
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0",
          variant === "primary" ? "bg-gradient-to-r from-signal to-[#8fb8ff]" : "bg-white/[0.06]",
        )}
      />
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  );

  return (
    <Magnetic>
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className={base}
          aria-label={ariaLabel}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={base} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}
