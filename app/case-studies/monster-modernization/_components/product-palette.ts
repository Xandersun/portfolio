import type { CSSProperties } from "react";

/**
 * Product palette for every reconstructed Monster Works screen and
 * interactive prototype on this page. Kept separate from the portfolio's
 * orange, which stays reserved for editorial elements (annotations,
 * section accents, explanatory highlights).
 *
 * Exposed two ways from one source:
 *  - PRODUCT: raw values, for APIs that need them (AG Grid theme params).
 *  - productVars: CSS custom properties set on this page's root element only,
 *    used in markup as Tailwind classes like `bg-(--mw-primary)`.
 *
 * Contrast (WCAG): white on appBar 10.4:1, white on primary 5.2:1,
 * navActive on white 8.7:1, navActive on selected 7.1:1, primary on #F8FAFC 4.9:1.
 */
export const PRODUCT = {
  /** App bar and global navigation */
  appBar: "#1E3A8A",
  /** Active tab / section indicators and their text */
  navActive: "#1E40AF",
  /** Primary actions, checkboxes, controls, focus rings */
  primary: "#2563EB",
  primaryHover: "#1D4ED8",
  /** Selected rows and selected items */
  selected: "#DBEAFE",
  /** Hover states and subtle highlights */
  hover: "#EFF6FF",
  /** Semantic statuses — meaning, not branding */
  status: {
    success: "#15803D",
    warning: "#B45309",
    danger: "#B91C1C",
    info: "#2563EB",
    neutral: "#64748B",
    muted: "#94A3B8",
  },
} as const;

export const productVars = {
  "--mw-app-bar": PRODUCT.appBar,
  "--mw-nav-active": PRODUCT.navActive,
  "--mw-primary": PRODUCT.primary,
  "--mw-primary-hover": PRODUCT.primaryHover,
  "--mw-selected": PRODUCT.selected,
  "--mw-hover": PRODUCT.hover,
} as CSSProperties;

/** Keyboard focus for controls inside product mockups (editorial controls use FOCUS). */
export const PRODUCT_FOCUS =
  "outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--mw-primary)";

/** Shared app-bar strip used at the top of every reconstructed screen. */
export const APP_BAR = "bg-(--mw-app-bar) text-white";

/**
 * Mockup typeface. Matches the other case studies (e.g. Capital One's
 * ENTERPRISE_FONT_STACK) — product screens use the system UI font, editorial
 * text stays in Manrope.
 */
export const PRODUCT_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
export const PRODUCT_FONT_STYLE = { fontFamily: PRODUCT_FONT } as const;
