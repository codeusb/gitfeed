/**
 * AUTO-GENERATED FROM shared/tokens.json - DO NOT EDIT DIRECTLY!
 * Apple HIG Monochrome Space Black / Silver Design Tokens
 * To modify tokens, edit shared/tokens.json and run 'npm run tokens:gen'
 */

export type ThemeMode = 'dark' | 'light' | 'system';

export interface ThemeTokens {
  isDark: boolean;
  bgPage: string;
  bgSurface: string;
  bgCard: string;
  bgCardRead: string;
  bgSubtle: string;
  bgInput: string;
  borderSubtle: string;
  borderMuted: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentSubtle: string;
  accentContrast: string;
  statusBar: 'light-content' | 'dark-content';
  statusSuccess: string;
  statusWarning: string;
  statusError: string;
  statusInfo: string;
}

export const APPLE_RADII = {
  none: 0,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 28,
  capsule: 9999,
} as const;

/** @deprecated Use APPLE_RADII instead */
export const ASTRYX_RADII = {
  none: 0,
  inner: 8,
  element: 12,
  container: 16,
  page: 28,
  full: 9999,
} as const;

export const APPLE_FONT_SIZES = {
  caption2: 11,
  caption1: 12,
  footnote: 13,
  subhead: 15,
  callout: 16,
  body: 17,
  headline: 17,
  title3: 20,
  title2: 22,
  title1: 28,
  largeTitle: 34,
} as const;

/** @deprecated Use APPLE_FONT_SIZES instead */
export const ASTRYX_FONT_SIZES = {
  xs: 11,
  sm: 12,
  base: 15,
  lg: 17,
  xl: 20,
  '2xl': 22,
} as const;

export const APPLE_CONTROL_HEIGHTS = {
  compact: 34,
  regular: 42,
  touch: 44,
} as const;

/** @deprecated Use APPLE_CONTROL_HEIGHTS instead */
export const ASTRYX_CONTROL_HEIGHTS = {
  sm: 34,
  md: 42,
  lg: 44,
} as const;

export const ASTRYX_Z_INDEX = {
  base: 0,
  sticky: 10,
  dropdown: 20,
  modal: 30,
  toast: 40,
} as const;

export const SHARED_TOKENS = {
  "theme": {
    "light": {
      "bgPage": "#F5F5F7",
      "bgSurface": "#FFFFFF",
      "bgCard": "#FFFFFF",
      "bgCardHover": "rgba(29, 29, 31, 0.04)",
      "bgCardRead": "#F7F7FA",
      "bgSubtle": "#F7F7FA",
      "bgSubtleHover": "#EFEFF4",
      "bgInput": "#FFFFFF",
      "bgOverlay": "rgba(0, 0, 0, 0.28)",
      "bgModal": "#FFFFFF",
      "borderSubtle": "rgba(29, 29, 31, 0.12)",
      "borderMuted": "#AEAEB2",
      "borderEmphasized": "rgba(29, 29, 31, 0.24)",
      "textPrimary": "#1D1D1F",
      "textSecondary": "rgba(29, 29, 31, 0.62)",
      "textMuted": "rgba(29, 29, 31, 0.48)",
      "textDisabled": "rgba(29, 29, 31, 0.32)",
      "statusSuccess": "#248A3D",
      "statusWarning": "#B25000",
      "statusError": "#D70015",
      "statusInfo": "#1D1D1F",
      "statusBar": "dark-content"
    },
    "dark": {
      "bgPage": "#000000",
      "bgSurface": "#1C1C1E",
      "bgCard": "#1C1C1E",
      "bgCardHover": "#2C2C2E",
      "bgCardRead": "#161618",
      "bgSubtle": "#2C2C2E",
      "bgSubtleHover": "#3A3A3C",
      "bgInput": "#1C1C1E",
      "bgOverlay": "rgba(0, 0, 0, 0.62)",
      "bgModal": "#1C1C1E",
      "borderSubtle": "rgba(255, 255, 255, 0.14)",
      "borderMuted": "#636366",
      "borderEmphasized": "rgba(255, 255, 255, 0.26)",
      "textPrimary": "#F5F5F7",
      "textSecondary": "rgba(245, 245, 247, 0.64)",
      "textMuted": "rgba(245, 245, 247, 0.48)",
      "textDisabled": "rgba(245, 245, 247, 0.34)",
      "statusSuccess": "#30D158",
      "statusWarning": "#FF9F0A",
      "statusError": "#FF453A",
      "statusInfo": "#F5F5F7",
      "statusBar": "light-content"
    }
  },
  "palettes": {
    "monochrome": {
      "name": "深空黑银 (Apple Monochrome)",
      "light": {
        "primary": "#1D1D1F",
        "hover": "#000000",
        "subtle": "rgba(29, 29, 31, 0.08)",
        "border": "rgba(29, 29, 31, 0.25)",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#F5F5F7",
        "hover": "#FFFFFF",
        "subtle": "rgba(245, 245, 247, 0.12)",
        "border": "rgba(245, 245, 247, 0.28)",
        "contrast": "#000000"
      }
    }
  }
} as const;

export function getThemeTokens(isDark: boolean): ThemeTokens {
  const themeBase = isDark ? SHARED_TOKENS.theme.dark : SHARED_TOKENS.theme.light;
  const paletteTheme = isDark
    ? SHARED_TOKENS.palettes.monochrome.dark
    : SHARED_TOKENS.palettes.monochrome.light;

  return {
    isDark,
    bgPage: themeBase.bgPage,
    bgSurface: themeBase.bgSurface,
    bgCard: themeBase.bgCard,
    bgCardRead: themeBase.bgCardRead,
    bgSubtle: themeBase.bgSubtle,
    bgInput: themeBase.bgInput,
    borderSubtle: themeBase.borderSubtle,
    borderMuted: themeBase.borderMuted,
    textPrimary: themeBase.textPrimary,
    textSecondary: themeBase.textSecondary,
    textMuted: themeBase.textMuted,
    accent: paletteTheme.primary,
    accentHover: paletteTheme.hover,
    accentSubtle: paletteTheme.subtle,
    accentContrast: paletteTheme.contrast,
    statusBar: themeBase.statusBar as 'light-content' | 'dark-content',
    statusSuccess: themeBase.statusSuccess,
    statusWarning: themeBase.statusWarning,
    statusError: themeBase.statusError,
    statusInfo: themeBase.statusInfo,
  };
}
