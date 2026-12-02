"use client";

import { useState } from "react";
import { ChevronRight, X } from "lucide-react";

import { APP_BAR, PRODUCT_FOCUS, PRODUCT_FONT_STYLE } from "../_components/product-palette";

/**
 * Legacy modal history vs. modernized inline history. Both sides are
 * reconstructions with representative data; the legacy side is static.
 */

type Change = { field: string; from: string; to: string };
type Entry = { id: string; who: string; role: string; when: string; changes: Change[] };

const ENTRIES: Entry[] = [
  {
    id: "e1",
    who: "R. Whitfield",
    role: "Caseworker",
    when: "Nov 26, 2026 · 10:42",
    changes: [
      { field: "Phone", from: "(555) 014-7781", to: "(555) 014-2290" },
      { field: "Preferred contact", from: "Phone", to: "Email" },
    ],
  },
  {
    id: "e2",
    who: "S. Boateng",
    role: "Caseworker",
    when: "Nov 18, 2026 · 15:07",
    changes: [{ field: "City", from: "Dayton", to: "Columbus" }],
  },
  {
    id: "e3",
    who: "R. Whitfield",
    role: "Caseworker",
    when: "Nov 02, 2026 · 09:15",
    changes: [{ field: "Email", from: "jordan.e@example.com", to: "j.ellis@example.com" }],
  },
];

const FIELDS: [string, string][] = [
  ["First name", "Jordan"],
  ["Last name", "Ellis"],
  ["Email", "j.ellis@example.com"],
  ["Phone", "(555) 014-2290"],
  ["Preferred contact", "Email"],
  ["City", "Columbus"],
];

function RecordFields() {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-3">
      {FIELDS.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <span className="block text-[11px] text-[#64748B]">{k}</span>
          <span className="mt-0.5 block truncate border-b border-[#E2E8F0] pb-1 text-[12.5px] text-[#0F172A]">{v}</span>
        </div>
      ))}
    </div>
  );
}

function LegacyModal() {
  return (
    <div>
      <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#64748B]">Legacy · history in a modal</span>
      <div className="relative mt-3 overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
        <div className={"px-3 py-2 text-[12px] font-semibold " + APP_BAR}>
          Jordan Ellis · Core Information
        </div>
        <div className="p-4 blur-[1.5px]">
          <RecordFields />
        </div>
        {/* modal over the record */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/40 p-4">
          <div className="w-full max-w-[400px] rounded-md bg-white shadow-lg">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 py-2">
              <span className="text-[12.5px] font-bold">Change history</span>
              <X className="size-3.5 text-[#64748B]" aria-hidden />
            </div>
            <div className="max-h-[160px] overflow-hidden px-3 py-1">
              {ENTRIES.flatMap((e) =>
                e.changes.map((c) => (
                  <div
                    key={e.id + c.field}
                    className="grid grid-cols-[62px_70px_minmax(0,1fr)] gap-2 border-b border-[#F1F5F9] py-1.5 text-[11px] text-[#475569]"
                  >
                    <span className="tabular-nums">{e.when.slice(0, 6)}</span>
                    <span className="truncate">{c.field}</span>
                    <span className="truncate">
                      {c.from} → {c.to}
                    </span>
                  </div>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-2.5">
        <span className="text-[13px] leading-[1.45] text-[#64748B]">
          The modal covered the record. To check a change against the record, caseworkers had to close it and find the
          field again.
        </span>
      </div>
    </div>
  );
}

function InlineHistory() {
  const [open, setOpen] = useState<string | null>("e1");

  return (
    <div>
      <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FF5733]">Modernized · inline history</span>
      <div className="mt-3 overflow-hidden rounded-md border border-[#CBD5E1] bg-white" style={PRODUCT_FONT_STYLE}>
        <div className={"px-3 py-2 text-[12px] font-semibold " + APP_BAR}>
          Jordan Ellis · Core Information
        </div>
        <div className="p-4">
          <RecordFields />
        </div>
        <div className="border-t border-[#E2E8F0]">
          <span className="block px-4 pt-3 pb-1 text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748B]">
            History
          </span>
          {ENTRIES.map((e) => {
            const isOpen = open === e.id;
            return (
              <div key={e.id} className="border-t border-[#F1F5F9] first:border-t-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : e.id)}
                  aria-expanded={isOpen}
                  className={"flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-left text-[12px] hover:bg-(--mw-hover) " + PRODUCT_FOCUS}
                >
                  <ChevronRight
                    className={"size-3.5 shrink-0 text-[#94A3B8] transition-transform " + (isOpen ? "rotate-90" : "")}
                  />
                  <span className="font-semibold text-[#0F172A]">{e.who}</span>
                  <span className="text-[#64748B]">
                    updated {e.changes.length} field{e.changes.length > 1 ? "s" : ""}
                  </span>
                  <span className="ml-auto shrink-0 tabular-nums text-[#94A3B8]">{e.when}</span>
                </button>
                {isOpen && (
                  <div className="mx-4 mb-2.5 ml-[38px] flex flex-col gap-1 border-l-2 border-(--mw-nav-active) bg-(--mw-hover) py-1.5 pl-3">
                    {e.changes.map((c) => (
                      <span key={c.field} className="text-[12px] text-[#334155]">
                        <span className="font-semibold text-[#0F172A]">{c.field}</span>{" "}
                        <span className="text-[#94A3B8] line-through">{c.from}</span> →{" "}
                        <span className="font-semibold text-[#0F172A]">{c.to}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-3 flex gap-2.5">
        <span className="text-[13px] leading-[1.45] text-[#334155]">
          Each entry expands to show field-level changes, with the record still in view.
        </span>
      </div>
    </div>
  );
}

export function HistoryCompare() {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <LegacyModal />
      <InlineHistory />
    </div>
  );
}
