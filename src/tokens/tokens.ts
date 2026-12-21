/**
 * 428 Design System tokens (Melon Slice palette) as JS values.
 * Mirrors tokens.css — keep both files in sync.
 */
export const colors = {
  paper: '#F5F3F0',
  white: '#FFFFFF',
  ink: '#1C1A1F',
  ink800: '#2A2730',
  graphite: '#3A3640',
  textMuted: '#5E5966',
  textOnInkMuted: '#B8B2BF',
  slot: '#ECE8EF',
  accent: '#E74161',
  accent100: '#FCE3E9',
  accent600: '#C42D4C',
  online: '#3DDC84',
  wip: '#FFC94D',
} as const;

export const fonts = {
  display: "'Unbounded', 'Arial Black', sans-serif",
  body: "'GeistPixel', ui-monospace, monospace",
  mono: "'GeistPixel', ui-monospace, monospace",
} as const;

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 48,
  8: 64,
  9: 96,
} as const;

export const radii = {
  chip: 6,
  control: 12,
  card: 20,
  panel: 28,
} as const;

export const shadows = {
  rest: `4px 4px 0 ${colors.ink}`,
  raised: `6px 6px 0 ${colors.ink}`,
  pressed: `1px 1px 0 ${colors.ink}`,
  onInk: `8px 8px 0 ${colors.graphite}`,
} as const;

export type ColorToken = keyof typeof colors;
export type SpaceToken = keyof typeof space;
