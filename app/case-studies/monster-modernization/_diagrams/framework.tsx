import type { ReactNode } from "react";

import { Figure } from "../_components/primitives";

/* ------------------------------------------------------------------ */
/* Section 3 — decision framework                                      */
/* ------------------------------------------------------------------ */

const DIMENSIONS = [
  { name: "User impact", criteria: "Usage frequency · workflow criticality" },
  { name: "Engineering feasibility", criteria: "Effort · dependencies · technical feasibility · independence" },
  { name: "Long-term platform value", criteria: "Technical debt · reusability · future relevance" },
  { name: "Delivery and risk", criteria: "Implementation risk · delivery commitments · roadmap alignment" },
];

/**
 * Each row describes what was true of the work that ended up with that
 * approach. It is not a rule set: the criteria were weighed together,
 * case by case, with no scoring or order of precedence.
 */
const APPROACHES: { name: string; gist: string; cells: string[]; example: ReactNode }[] = [
  {
    name: "Structurally rebuild",
    gist: "For foundational systems",
    cells: [
      "High-frequency, core to daily work",
      "Incremental improvements wouldn't resolve the underlying architecture",
      "New functionality builds on it",
      "Larger effort, planned in advance",
    ],
    example: "Navigation",
  },
  {
    name: "Incrementally improve",
    gist: "For independent improvements",
    cells: [
      "Improved existing screens one piece at a time",
      "Relatively independent, few dependencies",
      "Reduced technical debt one component at a time",
      "Went into the engineering backlog and was built as capacity allowed",
    ],
    example: "Individual reusable components; individual forms",
  },
  {
    name: "Modernize through new features",
    gist: "For new work",
    cells: [
      "New workflows, plus selected high-traffic existing ones",
      "New screens built from reusable components",
      "Standard patterns spread through regular development",
      "Happened as part of roadmap work, without a separate redevelopment effort",
    ],
    example: "Standardized interaction patterns on new features",
  },
  {
    name: "Retain",
    gist: "For legacy areas left as they were",
    cells: [
      "Low usage frequency",
      "Extremely deep hierarchies and complex workflows",
      "The expected benefit didn't justify the effort",
      "Disproportionate implementation and regression risk",
    ],
    example: "Selected low-use legacy areas",
  },
];

export function DecisionFramework() {
  return (
    <Figure
      label="Modernization criteria and approaches"
      caption="The criteria we considered, grouped here after the fact. We weighed them together case by case, without a scoring system or a fixed order. Each row describes the kind of work that ended up with that approach."
    >
      <div className="overflow-x-auto">
        <div className="grid min-w-[900px] grid-cols-[190px_repeat(4,minmax(0,1fr))_170px]">
          <span className="border-b-2 border-[#0F172A] pb-3 text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
            Approach
          </span>
          {DIMENSIONS.map((d) => (
            <div key={d.name} className="border-b-2 border-[#0F172A] px-4 pb-3">
              <span className="block text-[14px] font-bold text-[#0F172A]">{d.name}</span>
              <span className="mt-1 block text-[12px] leading-[1.4] text-[#64748B]">{d.criteria}</span>
            </div>
          ))}
          <span className="border-b-2 border-[#FF5733] pb-3 pl-4 text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">
            In practice
          </span>

          {APPROACHES.map((a) => (
            <div key={a.name} className="contents">
              <div className="border-b border-[#E2E8F0] py-4 pr-4">
                <span className="block text-[16px] font-bold text-[#0F172A]">{a.name}</span>
                <span className="mt-1 block text-[13px] leading-[1.4] text-[#64748B]">{a.gist}</span>
              </div>
              {a.cells.map((c, j) => (
                <div key={j} className="border-b border-[#E2E8F0] px-4 py-4">
                  <span className="text-[14px] leading-[1.45] text-[#475569]">{c}</span>
                </div>
              ))}
              <div className="border-b border-[#E2E8F0] py-4 pl-4 text-[14px] leading-[1.45] font-semibold text-[#0F172A]">
                {a.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3 — cadence (schematic)                                     */
/* ------------------------------------------------------------------ */

const SPRINTS = 12;

export function CadenceStrip() {
  const backlogSprints = [1, 2, 4, 7, 9, 10, 11];
  const lanes = [
    {
      lane: "Feature work",
      sub: "Orange: new screens built from reusable components",
      render: (
        <div className="flex h-7 gap-[3px]">
          {Array.from({ length: SPRINTS }, (_, i) => (
            <span
              key={i}
              className="flex-1 rounded-[2px]"
              style={{ background: [2, 3, 8, 9].includes(i) ? "#FF5733" : "#CBD5E1" }}
            />
          ))}
        </div>
      ),
    },
    {
      lane: "Larger initiatives",
      sub: "Planned deliberately",
      render: (
        <div className="grid h-7" style={{ gridTemplateColumns: `repeat(${SPRINTS}, minmax(0,1fr))` }}>
          <span
            className="flex items-center rounded-[2px] bg-[#0F172A] px-3 text-[12px] font-semibold whitespace-nowrap text-white"
            style={{ gridColumn: "5 / span 4" }}
          >
            ~4 sprints
          </span>
        </div>
      ),
    },
    {
      lane: "Backlog improvements",
      sub: "Components and forms, as capacity allowed",
      render: (
        <div className="grid h-7 items-center" style={{ gridTemplateColumns: `repeat(${SPRINTS}, minmax(0,1fr))` }}>
          {Array.from({ length: SPRINTS }, (_, i) => (
            <span key={i} className="flex justify-center">
              {backlogSprints.includes(i) && <span className="size-2.5 rounded-full bg-[#0F172A]" />}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <Figure
      label="Modernization alongside feature work"
      kind="Schematic"
      caption="Illustrative timing, not a real schedule."
    >
      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[190px_minmax(0,1fr)] items-center">
            <span />
            <div className="grid" style={{ gridTemplateColumns: `repeat(${SPRINTS}, minmax(0,1fr))` }}>
              {Array.from({ length: SPRINTS }, (_, i) => (
                <span key={i} className="border-l border-[#E2E8F0] pb-2 pl-1.5 text-[11px] tabular-nums text-[#94A3B8]">
                  S{i + 1}
                </span>
              ))}
            </div>
          </div>
          {lanes.map((row) => (
            <div key={row.lane} className="grid grid-cols-[190px_minmax(0,1fr)] items-center border-t border-[#E2E8F0] py-3">
              <div className="pr-3">
                <span className="block text-[13px] font-semibold text-[#0F172A]">{row.lane}</span>
                <span className="block text-[12px] leading-[1.35] text-[#64748B]">{row.sub}</span>
              </div>
              {row.render}
            </div>
          ))}
        </div>
      </div>
    </Figure>
  );
}
