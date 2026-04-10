/**
 * Arees Design Tokens — V4 (Institutional Modern · "Misk-style")
 * ---------------------------------------------------------------------------
 * Reference: Misk Foundation (misk.org.sa).
 *
 *   • Pure white canvas — no ivory, no grain, no paper texture.
 *   • Locked Arees green (#006D3A) used confidently as the primary brand on
 *     white — the way Misk uses its signature hue.
 *   • Charcoal = near-black warm stone gray; text stays below #0C0A09.
 *   • No gold/ochre accent. The brand green is the only accent.
 *   • Typography: a single modern sans for both display and body, per script.
 *     Arabic → IBM Plex Sans Arabic (heavy for display, regular for body).
 *     Latin  → Inter (same strategy).
 *
 * Token *names* are kept identical to V2/V3 (paper / ink / charcoal / gold)
 * so existing component code inherits new values without refactors. "gold"
 * is preserved as a token but re-mapped to near-black so it is visually
 * neutral — any legacy reference gracefully degrades.
 */

/* INK — locked brand green. #006D3A stays verbatim per CLAUDE.md §7.3. */
export const ink = {
  50:  '#ECF7F0',
  100: '#CFEBD8',
  200: '#9DD6B1',
  300: '#63BF87',
  400: '#2EA361',
  500: '#006D3A', // ← canonical brand green, locked
  600: '#005D31',
  700: '#004D28',
  800: '#003C1F',
  900: '#002414',
} as const;

/* PAPER — crisp white canvas. Never warm. */
export const paper = {
  0:   '#FFFFFF', // absolute white — primary surface
  50:  '#FFFFFF', // primary body background
  100: '#FAFAF9', // sand-kissed alt section
  200: '#F5F5F4', // panel / card field
  300: '#E7E5E4', // hairline borders / dividers
  400: '#D6D3D1', // deeper divider
  500: '#A8A29E', // muted text on white
  600: '#78716C', // secondary text
  700: '#44403C', // near-dark text
  800: '#0C0A09', // dark panel background
} as const;

/* CHARCOAL — warm near-black text. Never pure #000. */
export const charcoal = {
  500: '#0C0A09', // primary text
  400: '#292524', // body text
  300: '#57534E', // secondary text
  200: '#A8A29E', // tertiary / muted
} as const;

/* GOLD — neutralized. Kept as a token so legacy references compile. */
export const gold = {
  500: '#0C0A09',
  400: '#292524',
  300: '#57534E',
  200: '#A8A29E',
} as const;

/* SEMANTIC — calibrated on white. */
export const semantic = {
  success: '#006D3A',
  warning: '#B45309',
  error:   '#B91C1C',
  info:    '#1D4ED8',
} as const;

/* SPACING — generous modern rhythm. */
export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
  40: '10rem',
  48: '12rem',
  56: '14rem',
  64: '16rem',
} as const;

/* RADIUS — modern soft corners. Misk uses rounded pills and 2xl card radii. */
export const radius = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  '3xl': '32px',
  full: '9999px',
} as const;

/* TYPE SCALE — modular, confident, sans-only. */
export const fontSize = {
  xs:   '0.75rem',
  sm:   '0.8125rem',
  base: '1rem',        // 16px body
  lg:   '1.125rem',
  xl:   '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.5rem',
  '5xl': '3.25rem',
  '6xl': '4.25rem',
  '7xl': '5.5rem',     // hero display
  '8xl': '7rem',       // monumental
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

export const lineHeight = {
  tight:  1.05,  // display
  snug:   1.18,
  normal: 1.5,
  relaxed:1.7,   // arabic body
  loose:  1.9,
} as const;

export const brand = {
  ink,
  paper,
  charcoal,
  gold,
  semantic,
  spacing,
  radius,
  fontSize,
  fontWeight,
  lineHeight,
} as const;

export type Brand = typeof brand;
