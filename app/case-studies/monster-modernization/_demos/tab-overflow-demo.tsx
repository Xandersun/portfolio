"use client";

import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

import { DemoLabel, FOCUS } from "../_components/primitives";
import { APP_BAR, PRODUCT_FOCUS, PRODUCT_FONT_STYLE } from "../_components/product-palette";

/**
 * Illustrative before/after of the legacy horizontal-tab overflow vs. the
 * grouped navigation. Section and group names are the confirmed Customer
 * Profile names; the click counts this demo produces depend on its own
 * widths and are NOT the measured 9 → 3 result. Group contents follow
 * navigation-consolidation.png (including items with no legacy mapping).
 */

const LEGACY = [
  "Core",
  "Ex Offender",
  "Education",
  "Transcripts & Report Cards",
  "Household Composition",
  "Address History",
  "Barriers",
  "Youth",
  "Disability",
  "Assistance",
  "Occupational Exams",
  "MSFW",
  "Employment Records",
  "Wage History",
  "Veteran Information",
  "Opt-In",
];

const GROUPS: { name: string; sections: string[] }[] = [
  {
    name: "Core Information",
    sections: ["Core", "Ex Offender", "Household Composition", "Address History", "Assistance", "Veteran Information", "Opt-In"],
  },
  { name: "Education", sections: ["Education", "Transcripts & Report Cards"] },
  { name: "Work History", sections: ["MSFW", "Employment Records", "Wage History"] },
  { name: "Barriers", sections: ["Barriers", "Youth", "Disability"] },
  { name: "Tests & Assessments", sections: ["Occupational Exams", "Test Scores", "Assessments"] },
  { name: "Documents", sections: ["Documents", "Resumes"] },
];

const TARGET = "Wage History";
const VISIBLE = 4;

function Counter({ clicks, done, tone }: { clicks: number; done: boolean; tone: "legacy" | "modern" }) {
  return (
    <div className="flex items-baseline gap-2">
      <span
        className="text-[28px] font-extrabold leading-none tabular-nums"
        style={{ color: tone === "modern" ? "#0F172A" : "#475569" }}
      >
        {clicks}
      </span>
      <span className="text-[13px] text-[#64748B]">
        {clicks === 1 ? "click" : "clicks"}
        {done ? ` · reached ${TARGET}` : ""}
      </span>
    </div>
  );
}

function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={"inline-flex cursor-pointer items-center gap-1 rounded px-1 text-[12px] font-semibold text-[#64748B] hover:text-[#FF5733] " + FOCUS}
    >
      <RotateCcw className="size-3" aria-hidden /> Reset
    </button>
  );
}

function LegacyTabs() {
  const [offset, setOffset] = useState(0);
  const [active, setActive] = useState("Core");
  const [clicks, setClicks] = useState(0);
  const done = active === TARGET;
  const max = LEGACY.length - VISIBLE;

  const shift = (d: number) => {
    const next = Math.min(max, Math.max(0, offset + d));
    if (next === offset) return;
    setOffset(next);
    setClicks((c) => c + 1);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Legacy · tabs</span>
        <ResetButton
          onClick={() => {
            setOffset(0);
            setActive("Core");
            setClicks(0);
          }}
        />
      </div>
      <div className="mt-3 overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
        <div className={"px-3 py-2 text-[12px] font-semibold " + APP_BAR}>
          Jordan Ellis · Customer Profile
        </div>
        <div className="flex items-stretch border-b border-[#E2E8F0]">
          <button
            type="button"
            aria-label="Previous tabs"
            onClick={() => shift(-1)}
            disabled={offset === 0}
            className={"flex w-8 shrink-0 cursor-pointer items-center justify-center border-r border-[#E2E8F0] bg-[#F8FAFC] text-(--mw-nav-active) hover:bg-(--mw-selected) disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-[#F8FAFC] " + PRODUCT_FOCUS}
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="grid min-w-0 flex-1" style={{ gridTemplateColumns: `repeat(${VISIBLE}, minmax(0,1fr))` }}>
            {LEGACY.slice(offset, offset + VISIBLE).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setActive(t);
                  setClicks((c) => c + 1);
                }}
                className={
                  "cursor-pointer truncate px-2 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.02em] " +
                  PRODUCT_FOCUS +
                  " " +
                  (t === active
                    ? "border-b-2 border-(--mw-nav-active) text-(--mw-nav-active)"
                    : "text-[#64748B] hover:bg-(--mw-hover) hover:text-(--mw-nav-active)")
                }
                title={t}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next tabs"
            onClick={() => shift(1)}
            disabled={offset === max}
            className={"flex w-8 shrink-0 cursor-pointer items-center justify-center border-l border-[#E2E8F0] bg-[#F8FAFC] text-(--mw-nav-active) hover:bg-(--mw-selected) disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-[#F8FAFC] " + PRODUCT_FOCUS}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
        <div className="flex h-[352px] items-center justify-center px-4 text-center text-[13px] text-[#64748B]">
          {done ? (
            <span className="font-semibold text-[#0F172A]">{TARGET}</span>
          ) : (
            <span>
              {LEGACY.length - VISIBLE} of {LEGACY.length} tabs are hidden. Use › to reveal them.
            </span>
          )}
        </div>
      </div>
      <div className="mt-4">
        <Counter clicks={clicks} done={done} tone="legacy" />
      </div>
    </div>
  );
}

function GroupedNav() {
  // Groups open and close independently, like an inline accordion menu:
  // any number can be open at once, and toggling a group never changes
  // the selected section.
  const [openGroups, setOpenGroups] = useState<string[]>(["Core Information"]);
  const [section, setSection] = useState("Core");
  const [clicks, setClicks] = useState(0);
  const done = section === TARGET;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">Modernized · grouped navigation</span>
        <ResetButton
          onClick={() => {
            setOpenGroups(["Core Information"]);
            setSection("Core");
            setClicks(0);
          }}
        />
      </div>
      <div className="mt-3 overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
        <div className={"px-3 py-2 text-[12px] font-semibold " + APP_BAR}>
          Jordan Ellis · Customer Profile
        </div>
        <div className="grid min-h-[392px] grid-cols-[170px_minmax(0,1fr)]">
          <div className="border-r border-[#E2E8F0] py-1.5">
            {GROUPS.map((g) => {
              const isOpen = openGroups.includes(g.name);
              const hasSelection = g.sections.includes(section);
              return (
                <div key={g.name}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      setOpenGroups((prev) =>
                        prev.includes(g.name) ? prev.filter((x) => x !== g.name) : [...prev, g.name],
                      );
                      setClicks((c) => c + 1);
                    }}
                    className={
                      "flex w-full cursor-pointer items-center gap-1.5 px-3 py-1.5 text-left text-[12px] font-semibold " +
                      PRODUCT_FOCUS +
                      " " +
                      (hasSelection
                        ? "text-(--mw-nav-active)"
                        : "text-[#475569] hover:bg-(--mw-hover) hover:text-(--mw-nav-active)")
                    }
                  >
                    {isOpen ? (
                      <ChevronDown className="size-3.5 shrink-0 text-[#94A3B8]" aria-hidden />
                    ) : (
                      <ChevronRight className="size-3.5 shrink-0 text-[#94A3B8]" aria-hidden />
                    )}
                    {g.name}
                  </button>
                  {isOpen &&
                    g.sections.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          if (s === section) return;
                          setSection(s);
                          setClicks((c) => c + 1);
                        }}
                        className={
                          "block w-full cursor-pointer truncate border-l-2 py-1 pr-3 pl-8 text-left text-[11.5px] " +
                          PRODUCT_FOCUS +
                          " " +
                          (s === section
                            ? "border-(--mw-nav-active) bg-(--mw-selected) font-semibold text-(--mw-nav-active)"
                            : "border-transparent text-[#475569] hover:bg-(--mw-hover) hover:text-(--mw-nav-active)")
                        }
                      >
                        {s}
                      </button>
                    ))}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center px-3 text-center text-[13px]">
            <span className={done ? "font-semibold text-[#0F172A]" : "text-[#64748B]"}>
              {section}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Counter clicks={clicks} done={done} tone="modern" />
      </div>
    </div>
  );
}

export function TabOverflowDemo() {
  return (
    <div>
      <DemoLabel>
        Find {TARGET} in each version. Legacy: click › until the tab appears. Modernized: open Work History.
      </DemoLabel>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
        <LegacyTabs />
        <GroupedNav />
      </div>
    </div>
  );
}
