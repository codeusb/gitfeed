/**
 * AUTO-GENERATED FROM shared/tokens.json - DO NOT EDIT DIRECTLY!
 * To modify tokens, edit shared/tokens.json and run 'npm run gen:tokens'
 */

export type ThemeMode = 'dark' | 'light' | 'system';
export type ColorPalette = 'orange' | 'blue' | 'purple' | 'green' | 'monochrome';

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

export const ASTRYX_RADII = {
  none: 0,
  inner: 4,
  element: 8,
  container: 12,
  page: 28,
  full: 9999,
} as const;

export const ASTRYX_FONT_SIZES = {
  xs: 10,
  sm: 12,
  base: 14,
  lg: 17,
  xl: 20,
  '2xl': 24,
} as const;

export const ASTRYX_CONTROL_HEIGHTS = {
  sm: 28,
  md: 32,
  lg: 36,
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
      "bgPage": "#F1F4F7",
      "bgSurface": "#FFFFFF",
      "bgCard": "#FFFFFF",
      "bgCardHover": "#0536590C",
      "bgCardRead": "#F1F4F7",
      "bgSubtle": "#0536590C",
      "bgSubtleHover": "#05365919",
      "bgInput": "#FFFFFF",
      "bgOverlay": "#01122866",
      "bgModal": "#FFFFFF",
      "borderSubtle": "#05365919",
      "borderMuted": "#878D95",
      "borderEmphasized": "#CCD3DB",
      "textPrimary": "#0A1317",
      "textSecondary": "#445564",
      "textMuted": "#4E606F",
      "textDisabled": "#A4B0BC",
      "statusSuccess": "#0D8626",
      "statusWarning": "#E9AF08",
      "statusError": "#E3193B",
      "statusInfo": "#0064E0",
      "statusBar": "dark-content"
    },
    "dark": {
      "bgPage": "#111112",
      "bgSurface": "#1F1F22",
      "bgCard": "#1F1F22",
      "bgCardHover": "#28292C",
      "bgCardRead": "#1111127F",
      "bgSubtle": "#FFFFFF0C",
      "bgSubtleHover": "#FFFFFF19",
      "bgInput": "#111112",
      "bgOverlay": "#11111299",
      "bgModal": "#28292C",
      "borderSubtle": "#F2F4F619",
      "borderMuted": "#666A70",
      "borderEmphasized": "#494D53",
      "textPrimary": "#DFE2E5",
      "textSecondary": "#B0B5BB",
      "textMuted": "#AAAFB5",
      "textDisabled": "#6F747C",
      "statusSuccess": "#0D8626",
      "statusWarning": "#F2C00B",
      "statusError": "#F5394F",
      "statusInfo": "#0064E0",
      "statusBar": "light-content"
    }
  },
  "palettes": {
    "orange": {
      "name": "暖橙 (Astryx Orange)",
      "light": {
        "primary": "#EB6E00",
        "hover": "#E9690B",
        "subtle": "#F2790233",
        "border": "#EB6E00",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#FB8C00",
        "hover": "#FDB876",
        "subtle": "#F2790233",
        "border": "#B34A01",
        "contrast": "#FFFFFF"
      }
    },
    "blue": {
      "name": "电光蓝 (Astryx Blue)",
      "light": {
        "primary": "#0064E0",
        "hover": "#042F97",
        "subtle": "#0082FB33",
        "border": "#0064E0",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#0171E3",
        "hover": "#3E9EFB",
        "subtle": "#0082FB3F",
        "border": "#2694FE",
        "contrast": "#FFFFFF"
      }
    },
    "purple": {
      "name": "极光紫 (Astryx Purple)",
      "light": {
        "primary": "#5B08D8",
        "hover": "#3E0697",
        "subtle": "#7952FF33",
        "border": "#9081FF",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#7952FF",
        "hover": "#B3B0FE",
        "subtle": "#7952FF33",
        "border": "#7340FE",
        "contrast": "#FFFFFF"
      }
    },
    "green": {
      "name": "翡翠绿 (Astryx Green)",
      "light": {
        "primary": "#0D8626",
        "hover": "#09441F",
        "subtle": "#24BB5E33",
        "border": "#0D8626",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#0D8626",
        "hover": "#26A756",
        "subtle": "#24BB5E33",
        "border": "#0B991F",
        "contrast": "#FFFFFF"
      }
    },
    "monochrome": {
      "name": "极简黑白 (Monochrome)",
      "light": {
        "primary": "#0A1317",
        "hover": "#445564",
        "subtle": "#0A131733",
        "border": "#647685",
        "contrast": "#FFFFFF"
      },
      "dark": {
        "primary": "#DFE2E5",
        "hover": "#FFFFFF",
        "subtle": "#666A724C",
        "border": "#748695",
        "contrast": "#0A1317"
      }
    }
  }
} as const;

export function getThemeTokens(isDark: boolean, palette: ColorPalette = 'orange'): ThemeTokens {
  const themeBase = isDark ? SHARED_TOKENS.theme.dark : SHARED_TOKENS.theme.light;
  const paletteSet = SHARED_TOKENS.palettes[palette] || SHARED_TOKENS.palettes.orange;
  const paletteTheme = isDark ? paletteSet.dark : paletteSet.light;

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
