import { Building2, CalendarDays, Check, IdCard, Users } from "lucide-react";

import { Marker } from "./primitives";
import { APP_BAR, PRODUCT_FONT_STYLE } from "./product-palette";

/**
 * v2-only hero. The shared CaseHero has no slot for a product view or an
 * outcome strip, so this lives locally instead of changing the shared
 * component the other case studies use.
 */

/** The six groups, from legacy/navigation-consolidation.png. */
const GROUPS = ["Core Information", "Education", "Work History", "Barriers", "Tests & Assessments", "Documents"];

/** Former top-level sections now inside Core information (same source). */
const CORE_SECTIONS = [
  "Core info",
  "Ex-offender",
  "Household composition",
  "Address history",
  "Assistance",
  "Veteran info",
  "Opt-in",
];

const STATS = [
  { value: "9 → 3", label: "clicks on the best-case path", note: "up to 67% fewer" },
  { value: "16 → 6", label: "Customer Profile sections", note: "62.5% fewer destinations" },
  { value: "7", label: "program sections", note: "Ohio and Michigan deployments" },
  { value: "6 of 6", label: "initiatives implemented", note: "all in production" },
];

const SHIPPED = [
  "Navigation architecture",
  "Customer Profile consolidation",
  "Data tables (AG Grid)",
  "Inline history",
  "Component standards",
  "Forms",
];

function ProfileReconstruction() {
  return (
    <div
      className="overflow-hidden rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
      style={PRODUCT_FONT_STYLE}
    >
      {/* app bar */}
      <div className={"flex h-10 items-center px-4 " + APP_BAR}>
        <span className="text-[13px] font-bold">Monster Works</span>
      </div>

      <div className="flex">
        {/* collapsed global rail — record entities only, no invented destinations */}
        <div className="hidden w-12 shrink-0 flex-col items-center gap-4 border-r border-[#E2E8F0] bg-[#F8FAFC] py-4 text-[#64748B] sm:flex">
          <Users className="size-[18px] text-(--mw-nav-active)" aria-label="Customers" />
          <Building2 className="size-[18px]" aria-label="Employers" />
          <IdCard className="size-[18px]" aria-label="Staff" />
          <CalendarDays className="size-[18px]" aria-label="Events" />
        </div>

        <div className="min-w-0 flex-1">
          {/* record header */}
          <div className="flex items-center gap-3 px-5 pt-4 pb-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#E2E8F0] text-[12px] font-bold text-[#334155]">
              JE
            </span>
            <div className="min-w-0">
              <span className="block text-[15px] font-bold leading-tight">Jordan Ellis</span>
              <span className="block text-[12px] text-[#64748B]">Customer · 100482</span>
            </div>
          </div>

          {/* six groups */}
          <div className="relative flex gap-5 overflow-x-auto border-b border-[#E2E8F0] px-5 [scrollbar-width:none]">
            {GROUPS.map((g, i) => (
              <span
                key={g}
                className={
                  i === 0
                    ? "shrink-0 border-b-2 border-(--mw-nav-active) pb-2.5 text-[12.5px] font-semibold text-(--mw-nav-active)"
                    : "shrink-0 pb-2.5 text-[12.5px] text-[#64748B]"
                }
              >
                {g}
              </span>
            ))}
            <Marker n={1} className="-mt-2 hidden self-center md:inline-flex" />
          </div>

          {/* group body */}
          <div className="grid grid-cols-[150px_minmax(0,1fr)] sm:grid-cols-[180px_minmax(0,1fr)]">
            <div className="relative border-r border-[#E2E8F0] py-3">
              {CORE_SECTIONS.map((s, i) => (
                <span
                  key={s}
                  className={
                    i === 0
                      ? "block border-l-2 border-(--mw-nav-active) bg-(--mw-selected) px-4 py-1.5 text-[12px] font-semibold text-(--mw-nav-active)"
                      : "block border-l-2 border-transparent px-4 py-1.5 text-[12px] text-[#475569]"
                  }
                >
                  {s}
                </span>
              ))}
              <Marker n={2} className="absolute top-3 right-[-11px] hidden md:inline-flex" />
            </div>
            <div className="grid grid-cols-1 content-start gap-x-6 gap-y-3.5 px-5 py-4 sm:grid-cols-2">
              {[
                ["First name", "Jordan"],
                ["Last name", "Ellis"],
                ["Email", "j.ellis@example.com"],
                ["Phone", "(555) 014-2290"],
                ["Preferred contact", "Email"],
                ["City", "Columbus"],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <span className="block text-[11px] text-[#64748B]">{k}</span>
                  <span className="mt-0.5 block truncate border-b border-[#E2E8F0] pb-1.5 text-[13px]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function V2Hero() {
  return (
    <header className="w-full bg-[#F6F7F9] px-4 pt-12 pb-14 sm:px-8 md:px-[max(2rem,calc((100vw-1180px)/2))] md:pt-[96px] md:pb-[72px]">
      <div className="text-sm font-bold uppercase tracking-[0.05em] text-[#FF5733]">
        Monster Government Solutions · Monster Works
      </div>
      <h1 className="mt-3.5 max-w-[880px] text-balance text-[clamp(34px,6vw,60px)] font-extrabold leading-[1.06] tracking-[-0.045em] text-[#0F172A]">
        Modernizing a live casework platform.
      </h1>
      <p className="mt-5 max-w-[720px] text-lg leading-[1.55] text-[#334155]">
        When I joined, Monster Works had been in development for more than three years, and its navigation was already
        deep and crowded.
        Working with Engineering and Product Owners, we modernized it in pieces: we rebuilt the navigation, improved
        components and forms as capacity allowed, and left some low-use areas as they were.
      </p>
      <p className="mt-3 max-w-[720px] text-[16px] leading-[1.55] text-[#64748B]">
        I was one of four designers on the platform. I was responsible for the navigation and information architecture,
        and for the patterns we used for tables, change history, forms, and components.
      </p>

      {/* outcome strip */}
      <div className="mt-10 grid grid-cols-2 border-t border-[#CBD5E1] lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={
              "pt-5 pr-4 pb-2 " + (i % 2 === 1 ? "pl-5 lg:pl-6 " : "lg:pl-6 ") + (i > 0 ? "lg:border-l lg:border-[#E2E8F0] " : "lg:pl-0 ") + (i % 2 === 1 ? "border-l border-[#E2E8F0]" : "")
            }
          >
            <span className="block text-[clamp(28px,3.4vw,40px)] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums">
              {s.value}
            </span>
            <span className="mt-2 block text-[14px] font-semibold text-[#334155]">{s.label}</span>
            <span className="mt-0.5 block text-[13px] text-[#64748B]">{s.note}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#475569]">
        <span className="font-semibold uppercase tracking-[0.05em] text-[#0F172A]">Implemented</span>
        {SHIPPED.map((s) => (
          <span key={s} className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-[#FF5733]" aria-hidden />
            {s}
          </span>
        ))}
      </div>
      {/* product view + annotations */}
      <div className="mt-14">
        <ProfileReconstruction />
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)] md:items-start">
          <div className="flex gap-3">
            <Marker n={1} />
            <span className="text-[14px] leading-[1.5] text-[#334155]">
              <span className="font-semibold text-[#0F172A]">Six groups</span> replaced sixteen top-level Customer
              Profile sections.
            </span>
          </div>
          <div className="flex gap-3">
            <Marker n={2} />
            <span className="text-[14px] leading-[1.5] text-[#334155]">
              <span className="font-semibold text-[#0F172A]">The original sections</span> moved inside the group that
              matched their purpose.
            </span>
          </div>
          <span className="border-t border-[#E2E8F0] pt-4 text-[12px] leading-[1.5] text-[#94A3B8] md:border-t-0 md:border-l md:pt-0 md:pl-6">
            Reconstruction with representative data, not a production screenshot.
          </span>
        </div>
      </div>

    </header>
  );
}
