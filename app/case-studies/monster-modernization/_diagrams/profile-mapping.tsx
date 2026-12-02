import { Figure } from "../_components/primitives";

/**
 * Source: public/portfolio-import/images/legacy/navigation-consolidation.png.
 * Legacy numbering and names are taken from its left column; group
 * membership from its right-hand group descriptions (the left-side
 * brackets in that image don't match the arrows — gap 3).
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

/**
 * Group → legacy section numbers (1-based), plus contents the source image
 * lists for the group without a legacy mapping. Those are shown apart from
 * the mapped sections, with no implied relationship.
 */
const GROUPS: { name: string; members: number[]; alsoIncludes?: string[] }[] = [
  { name: "Core Information", members: [1, 2, 5, 6, 10, 15, 16] },
  { name: "Education", members: [3, 4] },
  { name: "Work History", members: [12, 13, 14] },
  { name: "Barriers", members: [7, 8, 9] },
  { name: "Tests & Assessments", members: [11], alsoIncludes: ["Test scores", "Assessments"] },
  { name: "Documents", members: [], alsoIncludes: ["Documents", "Resumes"] },
];

const groupOf = (n: number) => GROUPS.findIndex((g) => g.members.includes(n)) + 1;

const pad = (n: number) => String(n).padStart(2, "0");

export function ProfileMapping() {
  return (
    <Figure
      label="Customer Profile consolidation"
      caption="Sections were grouped by purpose. The numbers show where each original section moved."
    >
      {/* before: sixteen peer destinations */}
      <div className="flex items-baseline justify-between">
        <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
          Before · 16 sections
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {LEGACY.map((name, i) => (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white px-2 py-1 text-[13px] text-[#475569]"
          >
            <span className="font-mono text-[11px] text-[#94A3B8]">{pad(i + 1)}</span>
            {name}
            <span className="font-mono text-[11px] font-bold text-[#FF5733]">→{groupOf(i + 1)}</span>
          </span>
        ))}
      </div>

      <div className="my-7 flex items-center gap-3" aria-hidden>
        <span className="h-px flex-1 bg-[#E2E8F0]" />
        <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#FF5733]">Grouped by purpose</span>
        <span className="h-px flex-1 bg-[#E2E8F0]" />
      </div>

      {/* after: six groups */}
      <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">After · 6 groups</span>
      <div className="mt-3 grid grid-cols-1 border-t-2 border-[#0F172A] sm:grid-cols-2 lg:grid-cols-6">
        {GROUPS.map((g, i) => (
          <div
            key={g.name}
            className={"border-b border-[#E2E8F0] py-4 lg:border-b-0 lg:px-4 " + (i === 0 ? "lg:pl-0" : "lg:border-l")}
          >
            <span className="block font-mono text-[11px] font-bold text-[#FF5733]">{i + 1}</span>
            <span className="mt-1 block text-[16px] font-bold leading-tight text-[#0F172A]">{g.name}</span>
            <div className="mt-3 flex flex-col gap-1.5">
              {g.members.map((n) => (
                <span key={n} className="text-[13px] text-[#475569]">
                  <span className="mr-1.5 font-mono text-[11px] text-[#94A3B8]">{pad(n)}</span>
                  {LEGACY[n - 1]}
                </span>
              ))}
              {g.alsoIncludes && (
                <div className={g.members.length ? "mt-2 border-t border-dashed border-[#CBD5E1] pt-2" : ""}>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.05em] text-[#94A3B8]">
                    {g.members.length ? "Also in this group" : "Group contents"}
                  </span>
                  {g.alsoIncludes.map((x) => (
                    <span key={x} className="mt-1 block text-[13px] text-[#475569]">
                      {x}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}
