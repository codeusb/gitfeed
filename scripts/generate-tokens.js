#!/usr/bin/env node
/**
 * Single Source of Truth Token Generator for GitFeed
 * Reads shared/tokens.json and compiles:
 * 1. web/src/styles/tokens.css (CSS Custom Properties)
 * 2. mobile/src/theme/tokens.ts (React Native Theme Object)
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const sharedTokensPath = path.join(rootDir, 'shared', 'tokens.json');
const webCssPath = path.join(rootDir, 'web', 'src', 'styles', 'tokens.css');
const mobileTsPath = path.join(rootDir, 'mobile', 'src', 'theme', 'tokens.ts');

const tokens = JSON.parse(fs.readFileSync(sharedTokensPath, 'utf-8'));

// -------------------------------------------------------------
// 1. Generate Web CSS (tokens.css)
// -------------------------------------------------------------
function camelToKebab(str) {
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
}

function generateWebCss() {
  const light = tokens.theme.light;
  const dark = tokens.theme.dark;
  const defaultPalette = tokens.palettes.orange;

  let css = `/* ==========================================================================
   AUTO-GENERATED FROM shared/tokens.json - DO NOT EDIT DIRECTLY!
   To modify tokens, edit shared/tokens.json and run 'npm run gen:tokens'
   ========================================================================== */

:root {
  color-scheme: light;

  /* Astryx Core 0.7.19 Typography Tokens */
  --font-family-body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-family-heading: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-family-code: "SF Mono", Monaco, Consolas, monospace;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --font-size-4xs: 0.375rem;
  --font-size-3xs: 0.4375rem;
  --font-size-2xs: 0.5rem;
  --font-size-xs: 0.625rem;
  --font-size-sm: 0.75rem;
  --font-size-base: 0.875rem;
  --font-size-lg: 1.0625rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.8125rem;
  --font-size-4xl: 2.1875rem;
  --font-size-5xl: 2.625rem;

  /* Astryx Core 0.7.19 Spacing & Sizing Tokens */
  --spacing-0: 0rem;
  --spacing-0-5: 0.125rem;
  --spacing-1: 0.25rem;
  --spacing-1-5: 0.375rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-7: 1.75rem;
  --spacing-8: 2rem;
  --spacing-9: 2.25rem;
  --spacing-10: 2.5rem;
  --spacing-11: 2.75rem;
  --spacing-12: 3rem;
  --size-element-sm: 28px;
  --size-element-md: 32px;
  --size-element-lg: 36px;
  --border-width: 1px;

  /* Astryx Core 0.7.19 Radius Tokens */
  --radius-none: 0px;
  --radius-inner: 4px;
  --radius-element: 8px;
  --radius-container: 12px;
  --radius-chat: var(--radius-container);
  --radius-page: 28px;
  --radius-full: 9999px;

  /* Astryx Core 0.7.19 Z-Index Tiers */
  --z-base: 0;
  --z-sticky: 10;
  --z-dropdown: 20;
  --z-modal: 30;
  --z-toast: 40;

  /* Astryx Core 0.7.19 Shadow & State Ring Tokens */
  --shadow-low: 0px 1px 1px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 2px 8px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2));
  --shadow-med: 0px 1px 2px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 2px 12px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2));
  --shadow-high: 0px 2px 2px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 8px 24px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3));
  --shadow-inset-hover: inset 0px 0px 0px 2px light-dark(rgba(5, 54, 89, 0.15), rgba(223, 226, 229, 0.2));
  --shadow-inset-selected: inset 0px 0px 0px 2px rgba(1, 113, 227, 0.5);
  --shadow-inset-success: inset 0px 0px 0px 2px rgba(38, 167, 86, 0.3);
  --shadow-inset-warning: inset 0px 0px 0px 2px rgba(226, 164, 0, 0.3);
  --shadow-inset-error: inset 0px 0px 0px 2px rgba(227, 25, 59, 0.3);

  /* Astryx Color Tokens (Light Mode) */
  --color-background-body: ${light.bgPage};
  --color-background-surface: ${light.bgSurface};
  --color-background-card: ${light.bgCard};
  --color-background-popover: ${light.bgModal};
  --color-background-muted: ${light.bgSubtle};
  --color-overlay: ${light.bgOverlay};
  --color-overlay-hover: ${light.bgSubtle};
  --color-overlay-pressed: ${light.bgSubtleHover};
  --color-border: ${light.borderSubtle};
  --color-border-control: ${light.borderMuted};
  --color-border-emphasized: ${light.borderEmphasized};
  --color-text-primary: ${light.textPrimary};
  --color-text-secondary: ${light.textSecondary};
  --color-icon-secondary: ${light.textMuted};
  --color-text-disabled: ${light.textDisabled};
  --color-success: ${light.statusSuccess};
  --color-warning: ${light.statusWarning};
  --color-error: ${light.statusError};
  --color-info: ${light.statusInfo};

  /* Surfaces & Backgrounds (Light Mode) */
  --bg-page: ${light.bgPage};
  --bg-surface: ${light.bgSurface};
  --bg-card: ${light.bgCard};
  --bg-card-hover: ${light.bgCardHover};
  --bg-card-read: ${light.bgCardRead};
  --bg-subtle: ${light.bgSubtle};
  --bg-subtle-hover: ${light.bgSubtleHover};
  --bg-input: ${light.bgInput};
  --bg-overlay: ${light.bgOverlay};
  --bg-modal: ${light.bgModal};

  /* Borders & Dividers */
  --border-subtle: ${light.borderSubtle};
  --border-muted: ${light.borderMuted};
  --border-emphasized: ${light.borderEmphasized};

  /* Typography */
  --text-primary: ${light.textPrimary};
  --text-secondary: ${light.textSecondary};
  --text-muted: ${light.textMuted};
  --text-disabled: ${light.textDisabled};

  /* Semantic Feedback */
  --status-success: ${light.statusSuccess};
  --status-warning: ${light.statusWarning};
  --status-error: ${light.statusError};
  --status-info: ${light.statusInfo};

  /* Default Brand Accent: Orange */
  --accent-primary: ${defaultPalette.light.primary};
  --accent-hover: ${defaultPalette.light.hover};
  --accent-subtle: ${defaultPalette.light.subtle};
  --accent-border: ${defaultPalette.light.border};
  --accent-contrast: ${defaultPalette.light.contrast};
}

.dark, [data-theme="dark"] {
  color-scheme: dark;

  /* Astryx Color Tokens (Dark Mode) */
  --color-background-body: ${dark.bgPage};
  --color-background-surface: ${dark.bgSurface};
  --color-background-card: ${dark.bgCard};
  --color-background-popover: ${dark.bgModal};
  --color-background-muted: ${dark.bgCardRead};
  --color-overlay: ${dark.bgOverlay};
  --color-overlay-hover: ${dark.bgSubtle};
  --color-overlay-pressed: ${dark.bgSubtleHover};
  --color-border: ${dark.borderSubtle};
  --color-border-control: ${dark.borderMuted};
  --color-border-emphasized: ${dark.borderEmphasized};
  --color-text-primary: ${dark.textPrimary};
  --color-text-secondary: ${dark.textSecondary};
  --color-icon-secondary: ${dark.textMuted};
  --color-text-disabled: ${dark.textDisabled};
  --color-success: ${dark.statusSuccess};
  --color-warning: ${dark.statusWarning};
  --color-error: ${dark.statusError};
  --color-info: ${dark.statusInfo};

  /* Surfaces & Backgrounds (Dark Mode) */
  --bg-page: ${dark.bgPage};
  --bg-surface: ${dark.bgSurface};
  --bg-card: ${dark.bgCard};
  --bg-card-hover: ${dark.bgCardHover};
  --bg-card-read: ${dark.bgCardRead};
  --bg-subtle: ${dark.bgSubtle};
  --bg-subtle-hover: ${dark.bgSubtleHover};
  --bg-input: ${dark.bgInput};
  --bg-overlay: ${dark.bgOverlay};
  --bg-modal: ${dark.bgModal};

  /* Borders & Dividers */
  --border-subtle: ${dark.borderSubtle};
  --border-muted: ${dark.borderMuted};
  --border-emphasized: ${dark.borderEmphasized};

  /* Typography */
  --text-primary: ${dark.textPrimary};
  --text-secondary: ${dark.textSecondary};
  --text-muted: ${dark.textMuted};
  --text-disabled: ${dark.textDisabled};

  /* Semantic Feedback */
  --status-success: ${dark.statusSuccess};
  --status-warning: ${dark.statusWarning};
  --status-error: ${dark.statusError};
  --status-info: ${dark.statusInfo};

  /* Default Brand Accent: Orange */
  --accent-primary: ${defaultPalette.dark.primary};
  --accent-hover: ${defaultPalette.dark.hover};
  --accent-subtle: ${defaultPalette.dark.subtle};
  --accent-border: ${defaultPalette.dark.border};
  --accent-contrast: ${defaultPalette.dark.contrast};
}

/* ==========================================================================
   Extensible Accent Palette Token Sets (Data Attributes)
   ========================================================================== */
`;

  for (const [key, palette] of Object.entries(tokens.palettes)) {
    css += `
/* ${palette.name} */
[data-palette="${key}"] {
  --accent-primary: ${palette.light.primary};
  --accent-hover: ${palette.light.hover};
  --accent-subtle: ${palette.light.subtle};
  --accent-border: ${palette.light.border};
  --accent-contrast: ${palette.light.contrast};
}
.dark[data-palette="${key}"], [data-palette="${key}"].dark, [data-palette="${key}"] .dark {
  --accent-primary: ${palette.dark.primary};
  --accent-hover: ${palette.dark.hover};
  --accent-subtle: ${palette.dark.subtle};
  --accent-border: ${palette.dark.border};
  --accent-contrast: ${palette.dark.contrast};
}
`;
  }

  return css;
}

// -------------------------------------------------------------
// 2. Generate Mobile TypeScript (tokens.ts)
// -------------------------------------------------------------
function generateMobileTs() {
  const paletteKeys = Object.keys(tokens.palettes);
  const paletteUnion = paletteKeys.map((k) => `'${k}'`).join(' | ');

  const ts = `/**
 * AUTO-GENERATED FROM shared/tokens.json - DO NOT EDIT DIRECTLY!
 * To modify tokens, edit shared/tokens.json and run 'npm run gen:tokens'
 */

export type ThemeMode = 'dark' | 'light' | 'system';
export type ColorPalette = ${paletteUnion};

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

export const SHARED_TOKENS = ${JSON.stringify(tokens, null, 2)} as const;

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
`;

  return ts;
}

// -------------------------------------------------------------
// Write Files
// -------------------------------------------------------------
console.log('🔄 Compiling design tokens from shared/tokens.json...');

fs.writeFileSync(webCssPath, generateWebCss(), 'utf-8');
console.log(`✅ Generated Web CSS: ${path.relative(rootDir, webCssPath)}`);

fs.writeFileSync(mobileTsPath, generateMobileTs(), 'utf-8');
console.log(`✅ Generated Mobile TS: ${path.relative(rootDir, mobileTsPath)}`);

console.log('🎉 Token synchronization complete!');
