import { Figure } from "../_components/primitives";
import { PRODUCT_FONT_STYLE } from "../_components/product-palette";

/* ------------------------------------------------------------------ */
/* Section 1 — platform entities + ownership map                       */
/* ------------------------------------------------------------------ */

const ENTITIES = ["Customer", "Employer", "Staff", "Event"];

export function PlatformStrip() {
  return (
    <div className="mt-8 grid max-w-[1120px] grid-cols-1 border-y border-[#E2E8F0] md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <div className="py-5 md:pr-6">
        <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Core records</span>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {ENTITIES.map((e) => (
            <span key={e} className="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A]">
              {e}
            </span>
          ))}
        </div>
      </div>
      <div className="border-t border-[#E2E8F0] py-5 md:border-t-0 md:border-l md:px-6">
        <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Programs</span>
        <span className="mt-3 block text-[20px] font-bold text-[#0F172A]">7 specialized sections</span>
      </div>
      <div className="border-t border-[#E2E8F0] py-5 md:border-t-0 md:border-l md:pl-6">
        <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Deployments</span>
        <span className="mt-3 block text-[20px] font-bold text-[#0F172A]">Ohio · Michigan</span>
      </div>
    </div>
  );
}

const OWNERSHIP: { title: string; sub: string; items: string[]; strong?: boolean; muted?: boolean }[] = [
  {
    title: "My responsibilities",
    sub: "Design and specifications",
    strong: true,
    items: [
      "Navigation architecture",
      "Information architecture",
      "Data table interaction patterns, and the recommendation to use AG Grid",
      "Inline history and change tracking",
      "Reusable component standards",
      "Form design patterns",
      "Interaction specifications for engineering",
      "Reviewing and guiding the other designers' work",
    ],
  },
  {
    title: "With Engineering",
    sub: "Planned together",
    items: [
      "Setting the modernization strategy and priorities",
      "Coordinating priorities with engineering and product owners",
    ],
  },
  {
    title: "With Product Owners and Engineering",
    sub: "Agreed together",
    items: [
      "Final designs",
      "An information architecture grounded in Product Owners' domain expertise",
      "Technically feasible solutions",
    ],
  },
];

export function OwnershipMap() {
  return (
    <Figure label="My role" caption="I was one of four designers working on the platform.">
      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-[1.4fr_1fr_1fr]">
        {OWNERSHIP.map((col, i) => (
          <div
            key={col.title}
            className={
              "md:px-6 " +
              (i === 0 ? "md:pl-0 " : "md:border-l md:border-[#E2E8F0] ") +
              (col.muted ? "opacity-70" : "")
            }
          >
            <span
              className="block border-t-[3px] pt-3 text-[16px] font-bold text-[#0F172A]"
              style={{ borderColor: col.strong ? "#FF5733" : col.muted ? "#CBD5E1" : "#0F172A" }}
            >
              {col.title}
            </span>
            <span className="mt-0.5 block text-[13px] text-[#64748B]">{col.sub}</span>
            <div className="mt-4 flex flex-col gap-2.5">
              {col.items.map((item) => (
                <span key={item} className="text-[14px] leading-[1.45] text-[#334155]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 2 — the two navigation problems I inherited                 */
/* ------------------------------------------------------------------ */

/** Representative only: six nesting levels, no invented destination names. */
function DepthPanel() {
  return (
    <div>
      <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
        Problem 1 · Depth
      </span>
      <span className="mt-1 block text-[16px] font-bold text-[#0F172A]">Hierarchies up to six levels deep</span>
      <div className="mt-5 flex flex-col gap-1.5" aria-label="Six nested navigation levels">
        {Array.from({ length: 6 }, (_, i) => {
          const last = i === 5;
          return (
            <div key={i} className="flex items-center" style={{ paddingLeft: i * 22 }}>
              {i > 0 && <span className="mr-2 h-px w-3 bg-[#CBD5E1]" />}
              <span
                className={
                  "flex h-8 flex-1 items-center justify-between rounded-[3px] border px-3 text-[12px] " +
                  (last
                    ? "border-[#FF5733] bg-[#FFF1EC] font-semibold text-[#0F172A]"
                    : "border-[#CBD5E1] bg-white text-[#64748B]")
                }
              >
                <span>{last ? "Destination" : `Level ${i + 1}`}</span>
                <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">{i + 1}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Uses the confirmed Customer Profile section names as the tab labels. */
const TABS = [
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

function OverflowPanel() {
  const visible = 4;
  return (
    <div>
      <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
        Problem 2 · Overflow
      </span>
      <span className="mt-1 block text-[16px] font-bold text-[#0F172A]">Tabs wider than the screen</span>

      <div className="mt-5 overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
        <div className="flex items-stretch border-b border-[#E2E8F0]">
          <span className="flex w-8 shrink-0 items-center justify-center border-r border-[#E2E8F0] text-[#CBD5E1]">‹</span>
          <div className="grid min-w-0 flex-1" style={{ gridTemplateColumns: `repeat(${visible}, minmax(0,1fr))` }}>
            {TABS.slice(0, visible).map((t, i) => (
              <span
                key={t}
                className={
                  "truncate px-2 py-2.5 text-[11px] font-semibold uppercase tracking-[0.02em] " +
                  (i === 0 ? "border-b-2 border-(--mw-nav-active) text-(--mw-nav-active)" : "text-[#64748B]")
                }
              >
                {t}
              </span>
            ))}
          </div>
          <span className="relative flex w-8 shrink-0 items-center justify-center border-l border-[#FF5733] bg-[#FFF1EC] font-bold text-[#FF5733]">
            ›
          </span>
        </div>
        <div className="h-16" />
      </div>

      {/* tabs that don't fit */}
      <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Tabs hidden beyond the screen edge">
        {TABS.slice(visible).map((t) => (
          <span
            key={t}
            className="border border-dashed border-[#CBD5E1] px-2 py-1 text-[11px] text-[#94A3B8]"
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-3 block text-[13px] leading-[1.45] text-[#334155]">
        {TABS.length - visible} tabs sat past the edge of the screen. Reaching one meant clicking the arrow repeatedly
        before selecting it.
      </span>
    </div>
  );
}

export function InheritedProblems() {
  return (
    <Figure
      label="The navigation I inherited"
      kind="Representative"
      caption="Representative views, not production screenshots. The tab labels are the Customer Profile sections."
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-0">
        <div className="md:pr-10">
          <DepthPanel />
        </div>
        <div className="md:border-l md:border-[#E2E8F0] md:pl-10">
          <OverflowPanel />
        </div>
      </div>
    </Figure>
  );
}
