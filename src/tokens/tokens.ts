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

/** Semantic colors that change with `data-theme`. */
export const themes = {
  light: {
    bgPage: colors.paper,
    bgSurface: colors.white,
    bgHover: colors.paper,
    bgGhostHover: colors.white,
    bgField: colors.white,
    bgSlot: colors.slot,
    bgDisabled: colors.accent100,
    bgSelected: colors.ink,
    bgDanger: colors.accent100,
    bgDangerSolid: colors.accent600,
    bgAccentHover: colors.accent,
    bgOverlay: 'rgba(28, 26, 31, 0.55)',
    bgOwner: colors.wip,
    fgDefault: colors.ink,
    fgMuted: colors.textMuted,
    fgSelected: colors.white,
    fgDanger: colors.accent600,
    fgDangerSolid: colors.white,
    fgOnAccent: colors.ink,
    fgOwner: colors.ink,
    borderDefault: colors.ink,
    borderControl: colors.ink,
    borderTag: 'currentColor',
    borderInverse: colors.white,
    borderInverseControl: colors.white,
    focusRing: colors.accent,
  },
  dark: {
    bgPage: '#141217',
    bgSurface: colors.ink,
    bgHover: colors.ink800,
    bgGhostHover: colors.ink800,
    bgField: '#141217',
    bgSlot: colors.ink800,
    bgDisabled: colors.ink800,
    bgSelected: colors.white,
    bgDanger: '#3A2430',
    bgDangerSolid: colors.accent600,
    bgAccentHover: '#F28AA0',
    bgOverlay: 'rgba(8, 7, 10, 0.72)',
    bgOwner: colors.ink,
    fgDefault: colors.white,
    fgMuted: colors.textOnInkMuted,
    fgSelected: colors.ink,
    fgDanger: '#F28AA0',
    fgDangerSolid: colors.white,
    fgOnAccent: colors.ink,
    fgOwner: colors.wip,
    borderDefault: colors.graphite,
    borderControl: colors.textMuted,
    borderTag: colors.textMuted,
    borderInverse: colors.graphite,
    borderInverseControl: colors.textMuted,
    focusRing: colors.accent,
  },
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

export const borderWidths = {
  default: 3,
  control: 3,
  divider: 2,
} as const;

export const controlSizes = {
  sm: 44,
  md: 52,
} as const;

/** Shapes set by `data-density="app"`. */
export const appDensity = {
  radii: { chip: 6, control: 6, card: 6, panel: 6 },
  borderWidths: { default: 3, control: 2, divider: 2 },
  controlSizes: { sm: 44, md: 48 },
} as const;

/** Light theme only: the dark theme has no hard shadows. */
export const shadows = {
  rest: `4px 4px 0 ${colors.ink}`,
  raised: `6px 6px 0 ${colors.ink}`,
  pressed: `1px 1px 0 ${colors.ink}`,
  panel: `8px 8px 0 ${colors.ink}`,
  onInk: `8px 8px 0 ${colors.graphite}`,
  danger: `4px 4px 0 ${colors.accent600}`,
} as const;

export type ColorToken = keyof typeof colors;
export type ThemeName = keyof typeof themes;
export type SpaceToken = keyof typeof space;
