import { FOCUS, Figure, Marker } from "../_components/primitives";
import { TabOverflowDemo } from "../_demos/tab-overflow-demo";

/* ------------------------------------------------------------------ */
/* Section 4 — best-case click path                                    */
/* ------------------------------------------------------------------ */

export function ClickReduction() {
  return (
    <Figure
      label="Tab overflow and navigation depth"
      kind="Illustrative"
      caption="The demo illustrates the interaction problem. Its click counts depend on the demo's own widths and aren't the measured result, which was nine clicks to three in the best case when navigating to certain pages."
    >
      <div className="mb-8 grid grid-cols-1 gap-6 border-b border-[#E2E8F0] pb-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10">
        <div>
          <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">Measured, best case</span>
          <span className="mt-1 block text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums">
            9 → 3
          </span>
          <span className="mt-1.5 block text-[13px] text-[#64748B]">clicks to reach certain pages · up to 67% fewer</span>
        </div>
        <div className="flex flex-col gap-2.5 md:border-l md:border-[#E2E8F0] md:pl-10">
          <span className="text-[14px] leading-[1.5] text-[#334155]">
            <span className="font-semibold text-[#0F172A]">Depth.</span> Many destinations were several levels down.
          </span>
          <span className="text-[14px] leading-[1.5] text-[#334155]">
            <span className="font-semibold text-[#0F172A]">Overflow.</span> Tabs didn&apos;t fit across the screen, so
            users clicked an arrow repeatedly to reveal the tab they needed.
          </span>
        </div>
      </div>
      <TabOverflowDemo />
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4 — rebuild vs retain                                       */
/* ------------------------------------------------------------------ */

const TRADEOFF_ROWS = [
  {
    factor: "Usage",
    rebuild: "Used constantly for daily work",
    retain: "Low frequency",
  },
  {
    factor: "Hierarchy",
    rebuild: "Up to six levels deep, and new features would add more",
    retain: "Extremely deep",
  },
  {
    factor: "Efficiency payoff",
    rebuild: "Up to 9 → 3 clicks in the best case",
    retain: "The expected benefit didn't justify the effort",
  },
  {
    factor: "Scalability",
    rebuild: "The flatter structure left room for new functionality",
    retain: "Left as an exception. Consistency was a goal, not a requirement",
  },
  {
    factor: "Workflow complexity",
    rebuild: "Incremental fixes couldn't resolve the underlying structure",
    retain: "Complex workflows",
  },
  {
    factor: "Risk",
    rebuild: "Larger effort, planned in advance",
    retain: "Disproportionate implementation and regression risk",
  },
];

export function RebuildVsRetain() {
  return (
    <Figure
      label="Rebuilt vs. retained navigation"
      caption="Some areas kept their legacy navigation. They were used infrequently, had very deep hierarchies and complex workflows, and carried a high risk of regressions, so the expected benefit didn't justify the effort."
    >
      <div className="overflow-x-auto">
        <div className="grid min-w-[640px] grid-cols-[170px_minmax(0,1fr)_minmax(0,1fr)]">
          <span className="border-b-2 border-[#0F172A] pb-3" />
          <div className="border-b-2 border-[#FF5733] px-5 pb-3">
            <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">Rebuilt</span>
            <span className="mt-1 block text-[16px] font-bold text-[#0F172A]">Primary navigation</span>
          </div>
          <div className="border-b-2 border-dashed border-[#94A3B8] px-5 pb-3">
            <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Retained</span>
            <span className="mt-1 block text-[16px] font-bold text-[#475569]">
              Low-use, deeply nested areas
            </span>
          </div>
          {TRADEOFF_ROWS.map((r) => (
            <div key={r.factor} className="contents">
              <span className="border-b border-[#E2E8F0] py-3.5 text-[13px] font-semibold text-[#0F172A]">{r.factor}</span>
              <span className="border-b border-[#E2E8F0] px-5 py-3.5 text-[14px] leading-[1.45] text-[#0F172A]">
                {r.rebuild}
              </span>
              <span className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 text-[14px] leading-[1.45] text-[#64748B]">
                {r.retain}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4 — interaction spec (progressive disclosure)               */
/* ------------------------------------------------------------------ */

const SPEC = [
  {
    t: "Asymmetric hover delays",
    d: "60ms to open, so quick cursor sweeps don't expand menus; 150ms to close, so a diagonal move toward a submenu doesn't dismiss it.",
  },
  {
    t: "Close-timer handoff",
    d: "Leaving a trigger starts the close timer; entering its flyout cancels it. No hit-area geometry needed.",
  },
  { t: "Dismissal", d: "Flyouts close on pointer-leave timeout, outside click, or Esc." },
  { t: "Chevrons", d: "Distinguish items that open a page from items that open a submenu." },
  { t: "Path highlighting", d: "The parent path stays highlighted when a nested item is open, so users keep their place." },
];

export function InteractionSpec() {
  return (
    <details className="group mt-10 max-w-[1120px] border-y border-[#E2E8F0]">
      <summary className={"flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden " + FOCUS}>
        <span>
          <span className="block text-[16px] font-bold text-[#0F172A]">Interaction specifications for Engineering</span>
          <span className="block text-[13px] text-[#64748B]">Hover timing, dismissal, and wayfinding details I documented for the new navigation</span>
        </span>
        <span className="text-[20px] leading-none text-[#FF5733] transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="grid grid-cols-1 gap-x-10 gap-y-5 pb-6 md:grid-cols-2">
        {SPEC.map((s, i) => (
          <div key={s.t} className="flex gap-3">
            <Marker n={i + 1} className="mt-0.5 bg-[#0F172A]" />
            <span className="text-[14px] leading-[1.5] text-[#334155]">
              <span className="font-semibold text-[#0F172A]">{s.t}.</span> {s.d}
            </span>
          </div>
        ))}
      </div>
    </details>
  );
}
