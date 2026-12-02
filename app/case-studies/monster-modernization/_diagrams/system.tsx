import { Check, Minus } from "lucide-react";

import { Figure, Marker } from "../_components/primitives";
import { APP_BAR, PRODUCT_FONT_STYLE } from "../_components/product-palette";

/* ------------------------------------------------------------------ */
/* Section 8 — one form pattern, two records (reconstruction)          */
/* ------------------------------------------------------------------ */

function MiniForm({
  record,
  section,
  fields,
  markers,
}: {
  record: string;
  section: string;
  fields: [string, string][];
  markers?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
      <div className={"px-3 py-2 text-[12px] font-semibold " + APP_BAR}>{record}</div>
      <div className="flex items-center justify-between px-4 pt-3.5">
        <span className="text-[14px] font-bold text-[#0F172A]">{section}</span>
        {markers && <Marker n={1} />}
      </div>
      <div className="relative grid grid-cols-2 gap-x-5 gap-y-3 px-4 pt-3 pb-4">
        {fields.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <span className="block text-[11px] font-semibold text-[#475569]">{k}</span>
            <span className="mt-1 block truncate rounded-[3px] border border-[#CBD5E1] px-2 py-1.5 text-[12px] text-[#0F172A]">
              {v}
            </span>
          </div>
        ))}
        {markers && <Marker n={2} className="absolute top-1 right-2" />}
      </div>
      <div className="flex items-center justify-end gap-2 border-t border-[#E2E8F0] px-4 py-2.5">
        {markers && <Marker n={3} className="mr-auto" />}
        <span className="rounded-[3px] border border-[#CBD5E1] px-2.5 py-1 text-[12px] font-semibold text-(--mw-nav-active)">Cancel</span>
        <span className="rounded-[3px] bg-(--mw-primary) px-2.5 py-1 text-[12px] font-semibold text-white">Save</span>
      </div>
    </div>
  );
}

export function FormPattern() {
  return (
    <Figure
      label="Shared form pattern"
      kind="Reconstruction"
      caption="Representative data and fields. The same form pattern and components were reused across record types, which kept screens consistent across programs."
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <MiniForm
          record="Customer · Jordan Ellis"
          section="Contact details"
          markers
          fields={[
            ["Email", "j.ellis@example.com"],
            ["Phone", "(555) 014-2290"],
            ["Preferred contact", "Email"],
            ["City", "Columbus"],
          ]}
        />
        <MiniForm
          record="Employer · Riverside Logistics"
          section="Company contact"
          fields={[
            ["Contact name", "Dana Price"],
            ["Phone", "(555) 019-4410"],
            ["Email", "hiring@example.com"],
            ["City", "Toledo"],
          ]}
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
        {[
          ["Section component", "The same header and structure on every record."],
          ["Field pattern", "The same labels, inputs, and layout grid."],
          ["Actions", "The same placement and order on every form."],
        ].map(([t, d], i) => (
          <div key={t} className="flex gap-2.5">
            <Marker n={i + 1} />
            <span className="text-[14px] leading-[1.45] text-[#334155]">
              <span className="block font-semibold text-[#0F172A]">{t}</span>
              {d}
            </span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 8 — from standards to adoption                              */
/* ------------------------------------------------------------------ */

const CHAIN = [
  { t: "Standards", d: "I defined the component and form patterns" },
  { t: "Reusable components", d: "Engineering built them once" },
  { t: "New and modernized screens", d: "Built from the shared components" },
  { t: "Other Monster Works teams", d: "Adopted the same components" },
];

export function AdoptionChain() {
  return (
    <Figure label="From standards to reuse">
      <div className="grid grid-cols-1 gap-0 md:grid-cols-4">
        {CHAIN.map((c, i) => (
          <div key={c.t} className={"border-l-[3px] py-2 pl-4 md:border-t-[3px] md:border-l-0 md:pt-4 md:pr-6 md:pl-0 " + (i === 3 ? "border-[#FF5733]" : "border-[#0F172A]")}>
            <span className="block text-[12px] font-bold tabular-nums text-[#FF5733]">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-1 block text-[16px] font-bold text-[#0F172A]">{c.t}</span>
            <span className="mt-1 block text-[13px] leading-[1.45] text-[#64748B]">{c.d}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-4 text-[13px] text-[#334155]">
        <span className="font-semibold text-[#0F172A]">What we observed:</span>
        <span>less design effort on later projects</span>
        <span>less development effort</span>
        <span>faster new features</span>
        <span>less maintenance</span>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 9 — what transferred across products                        */
/* ------------------------------------------------------------------ */

export function CrossProduct() {
  const yes = (t: string) => (
    <span className="flex items-start gap-2 text-[14px] leading-[1.45] text-[#0F172A]">
      <Check className="mt-0.5 size-4 shrink-0 text-[#FF5733]" aria-label="Reused" />
      {t}
    </span>
  );
  const no = (t: string) => (
    <span className="flex items-start gap-2 text-[14px] leading-[1.45] text-[#64748B]">
      <Minus className="mt-0.5 size-4 shrink-0 text-[#94A3B8]" aria-label="Not reused" />
      {t}
    </span>
  );
  return (
    <Figure
      label="Reuse across products"
      caption="Monster Government Solutions had two products. They didn't share a codebase or a component library, so the second product reused the design principles and patterns but not the code."
    >
      <div className="overflow-x-auto">
        <div className="grid min-w-[560px] grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)]">
          <span className="border-b-2 border-[#0F172A] pb-3" />
          <span className="border-b-2 border-[#0F172A] px-5 pb-3 text-[16px] font-bold text-[#0F172A]">Monster Works</span>
          <span className="border-b-2 border-dashed border-[#94A3B8] px-5 pb-3 text-[16px] font-bold text-[#475569]">
            The second product
          </span>

          <div className="border-b border-[#E2E8F0] py-4">
            <span className="block text-[13px] font-bold text-[#0F172A]">Code</span>
            <span className="block text-[12px] text-[#64748B]">Reusable components</span>
          </div>
          <div className="border-b border-[#E2E8F0] px-5 py-4">{yes("Reused across screens and adopted by other development teams")}</div>
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">{no("Not reused because of technical differences between the products")}</div>

          <div className="border-b border-[#E2E8F0] py-4">
            <span className="block text-[13px] font-bold text-[#0F172A]">Design</span>
            <span className="block text-[12px] text-[#64748B]">Form principles · interaction patterns</span>
          </div>
          <div className="border-b border-[#E2E8F0] px-5 py-4">{yes("Applied throughout")}</div>
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">{yes("Reused form design principles and general interaction patterns")}</div>
        </div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Section 10 — outcomes                                               */
/* ------------------------------------------------------------------ */

type Tag = "Measured" | "Structural";

const TAG_STYLE: Record<Tag, string> = {
  Measured: "bg-[#FF5733] text-white",
  Structural: "bg-[#0F172A] text-white",
};

const OUTCOMES: { title: string; items: { text: string; tag?: Tag; big?: string }[] }[] = [
  {
    title: "User efficiency",
    items: [
      { big: "9 → 3", text: "clicks to reach certain pages, best case (up to 67% fewer)", tag: "Measured" },
      { big: "16 → 6", text: "Customer Profile sections (62.5% fewer). This is a structural change, not a measured time saving", tag: "Structural" },
      { text: "Improved user efficiency" },
      { text: "Positive feedback from users and product owners" },
    ],
  },
  {
    title: "Design and engineering efficiency",
    items: [
      { text: "Reduced development effort through reusable components" },
      { text: "Faster implementation of new features" },
      { text: "Reduced design effort for later projects" },
      { text: "Reduced engineering maintenance" },
      { text: "Reusable components adopted by other Monster Works teams" },
    ],
  },
  {
    title: "Platform scalability",
    items: [
      { text: "New functionality added without deepening navigation" },
      { text: "Reduced technical debt" },
      { text: "Greater design consistency across programs" },
    ],
  },
];

export function Outcomes() {
  return (
    <div className="mt-10 max-w-[1120px]">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
        {OUTCOMES.map((col, i) => (
          <div key={col.title} className={i > 0 ? "md:border-l md:border-[#E2E8F0] md:pl-8" : "md:pr-8"}>
            <span className="block border-t-[3px] border-[#0F172A] pt-3 text-[16px] font-bold text-[#0F172A]">
              {col.title}
            </span>
            <div className="mt-5 flex flex-col gap-4">
              {col.items.map((it) => (
                <div key={it.text}>
                  {it.big && (
                    <span className="mb-1 block text-[34px] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums">
                      {it.big}
                    </span>
                  )}
                  <span className="block text-[14px] leading-[1.45] text-[#334155]">{it.text}</span>
                  {it.tag && (
                    <span
                      className={
                        "mt-1.5 inline-block rounded-[3px] px-1.5 py-[1px] text-[11px] font-bold uppercase tracking-[0.05em] " +
                        TAG_STYLE[it.tag]
                      }
                    >
                      {it.tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-4 text-[13px] text-[#64748B]">
        <span>
          <span className="font-bold text-[#0F172A]">Measured</span>: a counted result
        </span>
        <span>
          <span className="font-bold text-[#0F172A]">Structural</span>: a change in the product&apos;s structure
        </span>
      </div>
    </div>
  );
}
