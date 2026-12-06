#!/usr/bin/env node
/**
 * Single Source of Truth Token Generator for GitFeed
 * Reads shared/tokens.json and compiles:
 * 1. web/src/styles/tokens.css (Apple Liquid Glass & Monochrome HIG CSS Custom Properties)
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
function generateWebCss() {
  const light = tokens.theme.light;
  const dark = tokens.theme.dark;
  const defaultPalette = tokens.palettes.monochrome;

  let css = `/* ==========================================================================
   AUTO-GENERATED FROM shared/tokens.json - DO NOT EDIT DIRECTLY!
   Apple HIG Liquid Glass & Monochrome Space Black / Silver Design Tokens
   To modify tokens, edit shared/tokens.json and run 'npm run tokens:gen'
   ========================================================================== */

:root {
  color-scheme: light;

  /* Apple SF Pro Typography & Dynamic Type Stacks */
  --font-family-body: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
  --font-family-heading: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
  --font-family-code: "SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Dynamic Type Scale */
  --apple-type-large-title-size: 34px;
  --apple-type-large-title-lh: 41px;
  --apple-type-large-title-ls: -0.40px;
  --apple-type-title-1-size: 28px;
  --apple-type-title-1-lh: 34px;
  --apple-type-title-1-ls: -0.30px;
  --apple-type-title-2-size: 22px;
  --apple-type-title-2-lh: 28px;
  --apple-type-title-2-ls: -0.26px;
  --apple-type-title-3-size: 20px;
  --apple-type-title-3-lh: 25px;
  --apple-type-title-3-ls: -0.45px;
  --apple-type-headline-size: 17px;
  --apple-type-headline-lh: 22px;
  --apple-type-headline-ls: -0.43px;
  --apple-type-body-size: 17px;
  --apple-type-body-lh: 22px;
  --apple-type-body-ls: -0.43px;
  --apple-type-callout-size: 16px;
  --apple-type-callout-lh: 21px;
  --apple-type-callout-ls: -0.31px;
  --apple-type-subhead-size: 15px;
  --apple-type-subhead-lh: 20px;
  --apple-type-subhead-ls: -0.23px;
  --apple-type-footnote-size: 13px;
  --apple-type-footnote-lh: 18px;
  --apple-type-footnote-ls: -0.08px;
  --apple-type-caption-1-size: 12px;
  --apple-type-caption-1-lh: 16px;
  --apple-type-caption-1-ls: 0px;
  --apple-type-caption-2-size: 11px;
  --apple-type-caption-2-lh: 13px;
  --apple-type-caption-2-ls: 0.06px;

  /* Tailwind Font Size Aliases */
  --font-size-4xs: 0.5rem;
  --font-size-3xs: 0.5625rem;
  --font-size-2xs: 0.625rem;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.8125rem;
  --font-size-base: 0.9375rem;
  --font-size-lg: 1.0625rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.375rem;
  --font-size-3xl: 1.75rem;
  --font-size-4xl: 2.125rem;
  --font-size-5xl: 2.5rem;

  /* Apple Spacing & Sizing Tokens (4pt micro / 8pt macro) */
  --apple-spacing-1: 4px;
  --apple-spacing-2: 8px;
  --apple-spacing-3: 12px;
  --apple-spacing-4: 16px;
  --apple-spacing-5: 20px;
  --apple-spacing-6: 24px;
  --apple-spacing-8: 32px;
  --apple-size-control-compact: 34px;
  --apple-size-control-regular: 42px;
  --apple-size-control-touch: 44px;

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
  --size-element-sm: 34px;
  --size-element-md: 42px;
  --size-element-lg: 44px;
  --border-width: 1px;

  /* Apple Continuous Corner Radii (Squircle & Capsule Architecture) */
  --apple-radius-xs: 8px;
  --apple-radius-sm: 12px;
  --apple-radius-md: 16px;
  --apple-radius-lg: 24px;
  --apple-radius-xl: 28px;
  --apple-radius-capsule: 9999px;

  --radius-none: 0px;
  --radius-inner: var(--apple-radius-xs);
  --radius-element: var(--apple-radius-sm);
  --radius-container: var(--apple-radius-md);
  --radius-sheet: var(--apple-radius-lg);
  --radius-chat: var(--radius-container);
  --radius-page: var(--apple-radius-xl);
  --radius-full: var(--apple-radius-capsule);

  /* Explicit Z-Index Tiers */
  --z-base: 0;
  --z-sticky: 10;
  --z-dropdown: 20;
  --z-modal: 30;
  --z-toast: 40;

  /* Apple Monochrome & Surface Hierarchy (Light Mode: Silver Daylight) */
  --apple-accent: ${defaultPalette.light.primary};
  --apple-accent-hover: ${defaultPalette.light.hover};
  --apple-on-accent: ${defaultPalette.light.contrast};
  --apple-accent-muted: ${defaultPalette.light.subtle};
  --apple-bg-canvas: ${light.bgPage};
  --apple-bg-surface: ${light.bgSurface};
  --apple-bg-surface-secondary: ${light.bgSubtle};
  --apple-bg-surface-tertiary: ${light.bgSubtleHover};

  /* Alpha-Blended Labels & Hairlines */
  --apple-label-primary: ${light.textPrimary};
  --apple-label-secondary: ${light.textSecondary};
  --apple-label-tertiary: ${light.textDisabled};
  --apple-separator: ${light.borderSubtle};

  /* Six-Tier Titanium Grays (Light Mode) */
  --apple-gray-1: #8E8E93;
  --apple-gray-2: #AEAEB2;
  --apple-gray-3: #C7C7CC;
  --apple-gray-4: #D1D1D6;
  --apple-gray-5: #E5E5EA;
  --apple-gray-6: #F5F5F7;

  /* Functional Status Colors (Accessible Non-Fluorescent) */
  --apple-status-success-text: ${light.statusSuccess};
  --apple-status-warning-text: ${light.statusWarning};
  --apple-status-error-text: ${light.statusError};
  --apple-status-success-bg: rgba(36, 138, 61, 0.09);
  --apple-status-error-bg: rgba(215, 0, 21, 0.08);
  --apple-status-neutral: ${light.textSecondary};
  --apple-status-dot-success: #34C759;
  --apple-focus-ring: 0 0 0 3.5px rgba(29, 29, 31, 0.12);

  /* Liquid Glass Materials (Light Mode) */
  --apple-glass-bg: rgba(255, 255, 255, 0.68);
  --apple-glass-backdrop: blur(24px) saturate(190%) brightness(1.03);
  --apple-glass-border: 1px solid rgba(0, 0, 0, 0.06);
  --apple-glass-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.92), 0 4px 20px rgba(0, 0, 0, 0.04);

  --apple-glass-elevated-bg: rgba(255, 255, 255, 0.88);
  --apple-glass-elevated-backdrop: blur(32px) saturate(200%);
  --apple-glass-elevated-border: 1px solid rgba(0, 0, 0, 0.08);
  --apple-glass-elevated-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.92), 0 16px 48px rgba(0, 0, 0, 0.12);

  /* Tactile Physics & Shadows */
  --apple-shadow-card: 0 1px 3px rgba(0, 0, 0, 0.04), 0 6px 16px rgba(0, 0, 0, 0.05);
  --apple-press-scale: scale(0.97);
  --apple-transition-press: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);

  --shadow-low: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.04);
  --shadow-med: 0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-high: 0 16px 48px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-inset-hover: inset 0 0 0 1px rgba(29, 29, 31, 0.12);
  --shadow-inset-selected: inset 0 0 0 1.5px rgba(29, 29, 31, 0.35);
  --shadow-inset-success: inset 0 0 0 1.5px rgba(36, 138, 61, 0.3);
  --shadow-inset-warning: inset 0 0 0 1.5px rgba(178, 80, 0, 0.3);
  --shadow-inset-error: inset 0 0 0 1.5px rgba(215, 0, 21, 0.3);

  /* Semantic Aliases */
  --color-background-body: var(--apple-bg-canvas);
  --color-background-surface: var(--apple-bg-surface);
  --color-background-card: var(--apple-bg-surface);
  --color-background-popover: var(--apple-glass-elevated-bg);
  --color-background-muted: var(--apple-bg-surface-secondary);
  --color-overlay: ${light.bgOverlay};
  --color-overlay-hover: var(--apple-bg-surface-secondary);
  --color-overlay-pressed: var(--apple-bg-surface-tertiary);
  --color-border: var(--apple-separator);
  --color-border-control: ${light.borderMuted};
  --color-border-emphasized: ${light.borderEmphasized};
  --color-text-primary: var(--apple-label-primary);
  --color-text-secondary: var(--apple-label-secondary);
  --color-icon-secondary: ${light.textMuted};
  --color-text-disabled: var(--apple-label-tertiary);
  --color-success: var(--apple-status-success-text);
  --color-warning: var(--apple-status-warning-text);
  --color-error: var(--apple-status-error-text);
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

  /* Default Accent: Apple Monochrome Space Black */
  --accent-primary: ${defaultPalette.light.primary};
  --accent-hover: ${defaultPalette.light.hover};
  --accent-subtle: ${defaultPalette.light.subtle};
  --accent-border: ${defaultPalette.light.border};
  --accent-contrast: ${defaultPalette.light.contrast};
}

.dark, [data-theme="dark"] {
  color-scheme: dark;

  /* Apple Monochrome & Surface Hierarchy (Dark Mode: Space Black) */
  --apple-accent: ${defaultPalette.dark.primary};
  --apple-accent-hover: ${defaultPalette.dark.hover};
  --apple-on-accent: ${defaultPalette.dark.contrast};
  --apple-accent-muted: ${defaultPalette.dark.subtle};
  --apple-bg-canvas: ${dark.bgPage};
  --apple-bg-surface: ${dark.bgSurface};
  --apple-bg-surface-secondary: ${dark.bgSubtle};
  --apple-bg-surface-tertiary: ${dark.bgSubtleHover};

  /* Alpha-Blended Labels & Hairlines */
  --apple-label-primary: ${dark.textPrimary};
  --apple-label-secondary: ${dark.textSecondary};
  --apple-label-tertiary: ${dark.textDisabled};
  --apple-separator: ${dark.borderSubtle};

  /* Six-Tier Titanium Grays (Dark Mode) */
  --apple-gray-1: #98989D;
  --apple-gray-2: #636366;
  --apple-gray-3: #48484A;
  --apple-gray-4: #3A3A3C;
  --apple-gray-5: #2C2C2E;
  --apple-gray-6: #1C1C1E;

  /* Functional Status Colors */
  --apple-status-success-text: ${dark.statusSuccess};
  --apple-status-warning-text: ${dark.statusWarning};
  --apple-status-error-text: ${dark.statusError};
  --apple-status-success-bg: rgba(48, 209, 88, 0.14);
  --apple-status-error-bg: rgba(255, 69, 58, 0.14);
  --apple-status-neutral: ${dark.textSecondary};
  --apple-status-dot-success: #30D158;
  --apple-focus-ring: 0 0 0 3.5px rgba(245, 245, 247, 0.18);

  /* Liquid Glass Materials (Dark Mode) */
  --apple-glass-bg: rgba(28, 28, 30, 0.58);
  --apple-glass-backdrop: blur(24px) saturate(190%) brightness(1.08);
  --apple-glass-border: 1px solid rgba(255, 255, 255, 0.16);
  --apple-glass-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 12px 40px rgba(0, 0, 0, 0.45);

  --apple-glass-elevated-bg: rgba(38, 38, 42, 0.86);
  --apple-glass-elevated-backdrop: blur(32px) saturate(200%);
  --apple-glass-elevated-border: 1px solid rgba(255, 255, 255, 0.20);
  --apple-glass-elevated-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.26), 0 20px 56px rgba(0, 0, 0, 0.55);

  --apple-shadow-card: 0 1px 0 rgba(255, 255, 255, 0.04), 0 8px 24px rgba(0, 0, 0, 0.35);

  --shadow-low: 0 2px 10px rgba(0, 0, 0, 0.28);
  --shadow-med: 0 8px 32px rgba(0, 0, 0, 0.42);
  --shadow-high: 0 20px 56px rgba(0, 0, 0, 0.55);
  --shadow-inset-hover: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  --shadow-inset-selected: inset 0 0 0 1.5px rgba(245, 245, 247, 0.35);

  /* Semantic Aliases */
  --color-background-body: var(--apple-bg-canvas);
  --color-background-surface: var(--apple-bg-surface);
  --color-background-card: var(--apple-bg-surface);
  --color-background-popover: var(--apple-glass-elevated-bg);
  --color-background-muted: var(--apple-bg-surface-secondary);
  --color-overlay: ${dark.bgOverlay};
  --color-overlay-hover: var(--apple-bg-surface-secondary);
  --color-overlay-pressed: var(--apple-bg-surface-tertiary);
  --color-border: var(--apple-separator);
  --color-border-control: ${dark.borderMuted};
  --color-border-emphasized: ${dark.borderEmphasized};
  --color-text-primary: var(--apple-label-primary);
  --color-text-secondary: var(--apple-label-secondary);
  --color-icon-secondary: ${dark.textMuted};
  --color-text-disabled: var(--apple-label-tertiary);
  --color-success: var(--apple-status-success-text);
  --color-warning: var(--apple-status-warning-text);
  --color-error: var(--apple-status-error-text);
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

  /* Default Accent: Apple Monochrome Silver White */
  --accent-primary: ${defaultPalette.dark.primary};
  --accent-hover: ${defaultPalette.dark.hover};
  --accent-subtle: ${defaultPalette.dark.subtle};
  --accent-border: ${defaultPalette.dark.border};
  --accent-contrast: ${defaultPalette.dark.contrast};
}
`;
  return css;
}

// -------------------------------------------------------------
// 2. Generate Mobile TypeScript (tokens.ts)
// -------------------------------------------------------------
function generateMobileTs() {
  const ts = `/**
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

export const SHARED_TOKENS = ${JSON.stringify(tokens, null, 2)} as const;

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
`;

  return ts;
}

// -------------------------------------------------------------
// Write Files
// -------------------------------------------------------------
console.log('🔄 Compiling Apple HIG design tokens from shared/tokens.json...');

fs.writeFileSync(webCssPath, generateWebCss(), 'utf-8');
console.log(`✅ Generated Web CSS: ${path.relative(rootDir, webCssPath)}`);

fs.writeFileSync(mobileTsPath, generateMobileTs(), 'utf-8');
console.log(`✅ Generated Mobile TS: ${path.relative(rootDir, mobileTsPath)}`);

console.log('🎉 Token synchronization complete!');
