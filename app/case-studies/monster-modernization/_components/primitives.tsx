import type { ReactNode } from "react";
import { MousePointerClick } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Local primitives for the v2 Monster Works case study. Kept inside this
 * route so nothing here can affect the original
 * /case-studies/monster-modernization page.
 *
 * These render inside CaseSection, whose descendant selectors style every
 * p / ul / li / h3 / h4 — so diagram markup uses div/span only.
 */

export const INK = "#0F172A";
export const BODY = "#334155";
export const MUTED = "#64748B";
export const RULE = "#E2E8F0";
export const ACCENT = "#FF5733";

/** Numbered figure with a caption under a hairline. */
export function Figure({
  label,
  caption,
  kind,
  className,
  children,
}: {
  label: string;
  caption?: ReactNode;
  /** "Schematic" / "Reconstruction" — stated on the figure, not just in prose. */
  kind?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure aria-label={label} className={cn("mt-12 max-w-[1120px] border-t border-[#E2E8F0] pt-7", className)}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-[18px] leading-[1.35] font-bold text-[#0F172A]">{label}</span>
        {kind && <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#94A3B8]">{kind}</span>}
      </div>
      {children}
      {caption && (
        <figcaption className="mt-6 max-w-[720px] text-[14px] leading-normal text-[#64748B]">{caption}</figcaption>
      )}
    </figure>
  );
}

/** Shared keyboard focus treatment for every interactive control in the demos. */
export const FOCUS =
  "outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5733]";

/**
 * Placed directly above every interactive demonstration — and only those —
 * so static diagrams never carry it.
 */
export function DemoLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-[1.4]">
      <MousePointerClick className="size-4 shrink-0 text-[#FF5733]" aria-hidden />
      <span className="font-semibold text-[#FF5733]">Interactive demo</span>
      <span className="hidden text-[#CBD5E1] sm:inline" aria-hidden>
        ·
      </span>
      <span className="w-full text-[#475569] sm:w-auto">{children}</span>
    </div>
  );
}

/** Orange numbered annotation marker. */
export function Marker({ n, className }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#FF5733] text-[11px] font-bold text-white tabular-nums",
        className,
      )}
    >
      {n}
    </span>
  );
}

/**
 * Clearly-marked placeholder for facts Alex still needs to confirm.
 * Deliberately loud so it can't ship by accident.
 */
export function Tbd({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return (
    <span
      className={cn(
        "border border-dashed border-[#D97706] bg-[#FFFBEB] font-mono text-[12px] leading-[1.4] text-[#92400E]",
        block ? "block px-4 py-3" : "inline-block px-1.5 py-0.5",
      )}
    >
      TBD · {children}
    </span>
  );
}
