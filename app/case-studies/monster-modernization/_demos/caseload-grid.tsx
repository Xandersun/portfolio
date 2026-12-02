"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry, themeQuartz } from "ag-grid-community";
import type { ColDef, GetRowIdParams, SelectionChangedEvent } from "ag-grid-community";

import { Marker } from "../_components/primitives";
import { PRODUCT, PRODUCT_FOCUS, PRODUCT_FONT, PRODUCT_FONT_STYLE } from "../_components/product-palette";

/**
 * Caseload grid reconstruction — AG Grid Community only (no Enterprise
 * modules, so no license watermark). Bulk editing uses row selection plus
 * a toolbar action instead of Enterprise range selection.
 *
 * All people and values are representative sample data.
 */
ModuleRegistry.registerModules([AllCommunityModule]);

const STATUSES = ["Active", "Follow-up due", "Referred", "Placed", "On hold"] as const;
type Status = (typeof STATUSES)[number];

interface Row {
  id: string;
  customer: string;
  caseworker: string;
  status: Status;
  nextAppointment: string;
  lastContact: string;
  openReferrals: number;
  phone: string;
  email: string;
  city: string;
  enrolled: string;
}

const ME = "R. Whitfield";

const DETAILS: Record<string, Pick<Row, "phone" | "email" | "city" | "enrolled">> = {
  "100482": { phone: "(555) 014-2290", email: "j.ellis@example.com", city: "Columbus", enrolled: "2026-03-09" },
  "100517": { phone: "(555) 017-3381", email: "m.delgado@example.com", city: "Dayton", enrolled: "2026-04-14" },
  "100533": { phone: "(555) 012-9047", email: "a.okafor@example.com", city: "Toledo", enrolled: "2026-02-23" },
  "100541": { phone: "(555) 018-5512", email: "l.park@example.com", city: "Akron", enrolled: "2026-01-12" },
  "100562": { phone: "(555) 011-7736", email: "t.rivera@example.com", city: "Columbus", enrolled: "2026-05-04" },
  "100578": { phone: "(555) 019-2208", email: "g.nwosu@example.com", city: "Cincinnati", enrolled: "2026-03-30" },
  "100590": { phone: "(555) 013-6624", email: "s.brooks@example.com", city: "Dayton", enrolled: "2025-11-17" },
  "100604": { phone: "(555) 016-4459", email: "h.suzuki@example.com", city: "Columbus", enrolled: "2026-06-08" },
  "100619": { phone: "(555) 015-1183", email: "d.chen@example.com", city: "Toledo", enrolled: "2026-04-27" },
  "100627": { phone: "(555) 012-3370", email: "a.rahman@example.com", city: "Akron", enrolled: "2026-05-18" },
  "100635": { phone: "(555) 017-8841", email: "k.walsh@example.com", city: "Cincinnati", enrolled: "2026-02-02" },
  "100648": { phone: "(555) 014-9925", email: "e.rossi@example.com", city: "Columbus", enrolled: "2026-07-13" },
};

const BASE: Omit<Row, "phone" | "email" | "city" | "enrolled">[] = [
  { id: "100482", customer: "Jordan Ellis", caseworker: ME, status: "Follow-up due", nextAppointment: "2026-12-03", lastContact: "2026-11-18", openReferrals: 2 },
  { id: "100517", customer: "Maria Delgado", caseworker: ME, status: "Active", nextAppointment: "2026-12-04", lastContact: "2026-11-26", openReferrals: 1 },
  { id: "100533", customer: "Andre Okafor", caseworker: "S. Boateng", status: "Referred", nextAppointment: "2026-12-09", lastContact: "2026-11-20", openReferrals: 3 },
  { id: "100541", customer: "Lena Park", caseworker: ME, status: "Placed", nextAppointment: "—", lastContact: "2026-11-12", openReferrals: 0 },
  { id: "100562", customer: "Tomás Rivera", caseworker: ME, status: "Follow-up due", nextAppointment: "2026-12-02", lastContact: "2026-11-05", openReferrals: 1 },
  { id: "100578", customer: "Grace Nwosu", caseworker: "M. Alvarez", status: "Active", nextAppointment: "2026-12-10", lastContact: "2026-11-24", openReferrals: 2 },
  { id: "100590", customer: "Samuel Brooks", caseworker: ME, status: "On hold", nextAppointment: "—", lastContact: "2026-10-30", openReferrals: 0 },
  { id: "100604", customer: "Hana Suzuki", caseworker: ME, status: "Active", nextAppointment: "2026-12-05", lastContact: "2026-11-27", openReferrals: 1 },
  { id: "100619", customer: "David Chen", caseworker: "S. Boateng", status: "Follow-up due", nextAppointment: "2026-12-01", lastContact: "2026-11-02", openReferrals: 2 },
  { id: "100627", customer: "Aisha Rahman", caseworker: ME, status: "Referred", nextAppointment: "2026-12-08", lastContact: "2026-11-21", openReferrals: 2 },
  { id: "100635", customer: "Kevin Walsh", caseworker: "M. Alvarez", status: "Placed", nextAppointment: "—", lastContact: "2026-11-15", openReferrals: 0 },
  { id: "100648", customer: "Elena Rossi", caseworker: ME, status: "Active", nextAppointment: "2026-12-11", lastContact: "2026-11-25", openReferrals: 1 },
];

const SEED: Row[] = BASE.map((r) => ({ ...r, ...DETAILS[r.id] }));

const VIEWS = [
  { key: "mine", label: "My caseload", filter: (r: Row) => r.caseworker === ME },
  { key: "followup", label: "Follow-up due", filter: (r: Row) => r.status === "Follow-up due" },
  { key: "all", label: "All customers", filter: () => true },
] as const;

const DENSITY = { Comfortable: 48, Compact: 38, Dense: 30 } as const;
type Density = keyof typeof DENSITY;

const theme = themeQuartz.withParams({
  backgroundColor: "#FFFFFF",
  foregroundColor: "#0F172A",
  headerBackgroundColor: "#F1F5F9",
  headerTextColor: "#334155",
  oddRowBackgroundColor: "#F8FAFC",
  accentColor: PRODUCT.primary,
  selectedRowBackgroundColor: PRODUCT.selected,
  rowHoverColor: PRODUCT.hover,
  borderColor: "#E2E8F0",
  fontFamily: PRODUCT_FONT,
  fontSize: 13,
});

const STATUS_DOT: Record<Status, string> = {
  Active: PRODUCT.status.info,
  "Follow-up due": PRODUCT.status.warning,
  Referred: PRODUCT.status.neutral,
  Placed: PRODUCT.status.success,
  "On hold": PRODUCT.status.muted,
};

function StatusCell({ value }: { value: Status }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="size-[7px] rounded-full" style={{ background: STATUS_DOT[value] }} />
      {value}
      <span className="text-[10px] text-[#94A3B8]">▾</span>
    </span>
  );
}

/** Customer ID header carries annotation 1 (pinned identifiers). */
function IdHeader() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Marker n={1} />
      Customer ID
    </span>
  );
}

/** Status header carries annotation 3 inline, so it never overlaps the label. */
function StatusHeader() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Marker n={3} />
      Status
    </span>
  );
}

const NOTES = [
  { n: 1, t: "Pinned identifiers", d: "Customer ID and name stay visible while the rest of the row scrolls." },
  { n: 2, t: "Saved views", d: "Saved views are in the table's toolbar, and each column has its own filter." },
  { n: 3, t: "Inline editing", d: "Status can be changed directly in the table." },
  { n: 4, t: "Bulk updates", d: "Select several rows and set the same status for all of them." },
  { n: 5, t: "Row density", d: "Compact settings fit more rows on screen for large caseloads." },
];

export function CaseloadGrid() {
  const gridRef = useRef<AgGridReact<Row>>(null);
  const [rows, setRows] = useState<Row[]>(SEED);
  const [view, setView] = useState<(typeof VIEWS)[number]["key"]>("mine");
  const [density, setDensity] = useState<Density>("Compact");
  const [selected, setSelected] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState<Status>("Active");
  // On phone widths two pinned columns would fill the viewport, so pinning
  // is turned off there and the whole table scrolls horizontally instead.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const pin = narrow ? undefined : ("left" as const);

  const visible = useMemo(() => rows.filter(VIEWS.find((v) => v.key === view)!.filter), [rows, view]);

  const columnDefs = useMemo<ColDef<Row>[]>(
    () => [
      {
        field: "id",
        headerName: "Customer ID",
        pinned: pin,
        width: 164,
        headerComponentParams: { innerHeaderComponent: IdHeader },
        filter: "agTextColumnFilter",
      },
      { field: "customer", headerName: "Customer", pinned: pin, width: 150, filter: "agTextColumnFilter" },
      {
        field: "status",
        headerName: "Status",
        flex: 1.2,
        minWidth: 160,
        editable: true,
        cellEditor: "agSelectCellEditor",
        cellEditorParams: { values: [...STATUSES] },
        cellRenderer: StatusCell,
        headerComponentParams: { innerHeaderComponent: StatusHeader },
        cellClass: "cursor-pointer",
        filter: "agTextColumnFilter",
      },
      { field: "nextAppointment", headerName: "Next appointment", flex: 1.2, minWidth: 165, filter: "agTextColumnFilter" },
      { field: "lastContact", headerName: "Last contact", flex: 1, minWidth: 130, filter: "agTextColumnFilter" },
      {
        field: "openReferrals",
        headerName: "Open referrals",
        flex: 1,
        minWidth: 135,
        filter: "agNumberColumnFilter",
        type: "rightAligned",
      },
      { field: "caseworker", headerName: "Caseworker", flex: 1, minWidth: 130, filter: "agTextColumnFilter" },
      { field: "phone", headerName: "Phone", flex: 1, minWidth: 140, filter: "agTextColumnFilter" },
      { field: "email", headerName: "Email", flex: 1.4, minWidth: 200, filter: "agTextColumnFilter" },
      { field: "city", headerName: "City", flex: 1, minWidth: 120, filter: "agTextColumnFilter" },
      { field: "enrolled", headerName: "Enrolled", flex: 1, minWidth: 120, filter: "agTextColumnFilter" },
    ],
    [pin],
  );

  const getRowId = useCallback((p: GetRowIdParams<Row>) => p.data.id, []);
  const getRowHeight = useCallback(() => DENSITY[density], [density]);

  useEffect(() => {
    gridRef.current?.api?.resetRowHeights();
  }, [density]);

  const onSelectionChanged = useCallback((e: SelectionChangedEvent<Row>) => {
    setSelected(e.api.getSelectedRows().map((r) => r.id));
  }, []);

  const applyBulk = () => {
    setRows((prev) => prev.map((r) => (selected.includes(r.id) ? { ...r, status: bulkStatus } : r)));
    gridRef.current?.api?.deselectAll();
  };

  return (
    <div>
      <div className="min-w-0" style={PRODUCT_FONT_STYLE}>
        {/* toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Marker n={2} />
            <div className="flex rounded-md border border-[#CBD5E1] bg-white p-0.5" role="tablist" aria-label="Saved views">
              {VIEWS.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  role="tab"
                  aria-selected={view === v.key}
                  onClick={() => setView(v.key)}
                  className={
                    "cursor-pointer rounded px-2.5 py-1 text-[12px] font-semibold " +
                    PRODUCT_FOCUS +
                    " " +
                    (view === v.key ? "bg-(--mw-nav-active) text-white" : "text-[#475569] hover:bg-(--mw-hover) hover:text-(--mw-nav-active)")
                  }
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selected.length > 0 ? (
              <div className="flex items-center gap-2">
                <Marker n={4} />
                <span className="text-[12px] font-semibold text-[#0F172A]">{selected.length} selected · set status</span>
                <select
                  value={bulkStatus}
                  onChange={(e) => setBulkStatus(e.target.value as Status)}
                  className={"cursor-pointer rounded border border-[#CBD5E1] bg-white px-2 py-1 text-[12px] hover:border-(--mw-primary) " + PRODUCT_FOCUS}
                  aria-label="Status for selected rows"
                >
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={applyBulk}
                  className={"cursor-pointer rounded bg-(--mw-primary) px-2.5 py-1 text-[12px] font-semibold text-white hover:bg-(--mw-primary-hover) " + PRODUCT_FOCUS}
                >
                  Apply
                </button>
              </div>
            ) : (
              <span className="flex items-center gap-2 text-[12px] text-[#64748B]">
                <Marker n={4} className="bg-[#CBD5E1]" /> Select rows to bulk update
              </span>
            )}
            <div className="flex items-center gap-2">
              <Marker n={5} />
              <select
                value={density}
                onChange={(e) => setDensity(e.target.value as Density)}
                className={"cursor-pointer rounded border border-[#CBD5E1] bg-white px-2 py-1 text-[12px] hover:border-(--mw-primary) " + PRODUCT_FOCUS}
                aria-label="Row density"
              >
                {Object.keys(DENSITY).map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <AgGridReact<Row>
            // Remount when pinning changes so column order resets cleanly.
            key={narrow ? "narrow" : "wide"}
            ref={gridRef}
            theme={theme}
            rowData={visible}
            columnDefs={columnDefs}
            getRowId={getRowId}
            getRowHeight={getRowHeight}
            rowSelection={{ mode: "multiRow", checkboxes: true, headerCheckbox: true, enableClickSelection: false }}
            selectionColumnDef={{ pinned: pin, width: 48, maxWidth: 48 }}
            singleClickEdit
            stopEditingWhenCellsLoseFocus
            onCellValueChanged={(e) =>
              setRows((prev) => prev.map((r) => (r.id === e.data.id ? { ...e.data } : r)))
            }
            onSelectionChanged={onSelectionChanged}
            domLayout="autoHeight"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
        {NOTES.map((n) => (
          <div key={n.n} className="flex gap-2.5">
            <Marker n={n.n} />
            <span className="text-[14px] leading-[1.45] text-[#334155]">
              <span className="block font-semibold text-[#0F172A]">{n.t}</span>
              {n.d}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
