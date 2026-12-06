---
name: astryx-token-refactor
description: >-
  Use this skill when the user asks to refactor or unify a project's UI design
  system, CSS variables, Tailwind theme, or visual tokens based on Meta's Astryx
  design system (https://astryx.atmeta.com/) without replacing existing UI
  components or business logic.
---

# Astryx Visual Token Refactor (No-Component-Swap)

Refactor the project's visual design system using Meta's **Astryx (Core 0.7.19)**
exact design tokens while strictly preserving existing UI component libraries,
DOM structures, component APIs, and business logic.

## Core Constraints

1. **Tokens Only, Never Swap Components**:
   - Do NOT install or migrate to `@astryxdesign/*` React components unless explicitly requested.
   - Do NOT alter component tags, props interfaces, data flow, or business logic.
2. **Exact Numerical Fidelity (No Guessing)**:
   - Always use the exact token values in [references/tokens.md](./references/tokens.md) as the baseline.
   - If the user requests a newer Astryx version, verify live diffs via `npx @astryxdesign/cli docs tokens` or Astryx MCP (`https://astryx.atmeta.com/mcp`) before editing.

## Quick Reference: Five-Atom Baseline

Read [references/tokens.md](./references/tokens.md) for the complete 100% token table (including all extended hues, status pairs, and full font/spacing steps). Core defaults at a glance:

1. **Color (Light / Dark via `light-dark()`)**:
   - Accent: `#0064E0` / `#0171E3` (`--color-accent`), on-accent `#FFFFFF`
   - Canvas & Surfaces: body `#F1F4F7` / `#111112`, surface/card `#FFFFFF` / `#1F1F22`, popover `#FFFFFF` / `#28292C`
   - Text: primary `#0A1317` / `#DFE2E5`, secondary `#445564` / `#B0B5BB`, disabled `#A4B0BC` / `#6F747C`, accent `#0064E0` / `#3E9EFB`
   - Borders: default `#05365919` / `#F2F4F619`, emphasized `#CCD3DB` / `#494D53`, control `#878D95` / `#666A70` (`1px`)
   - Status: info `#0064E0`, success `#0D8626`, warning `#E9AF08` / `#F2C00B`, error `#E3193B` / `#F5394F`
2. **Spacing & Sizing**:
   - 4px base scale: `--spacing-0` (`0`) to `--spacing-12` (`3rem` / `48px`), plus `0-5` (`2px`), `1-5` (`6px`)
   - Control heights: `sm = 28px`, `md = 32px`, `lg = 36px`
3. **Typography & Type Scale**:
   - Geometric scale `round(14 × 1.2^step)`: base `0.875rem` (`14px`), `sm 0.75rem` (`12px`), `lg 1.0625rem` (`17px`), `xl 1.25rem` (`20px`), `2xl 1.5rem` (`24px`)
   - Coupled leading & weight: body (`14px` / `400` / `1.4286`), label (`14px` / `500` / `1.4286`), heading-1 (`24px` / `600` / `1.3333`) to heading-4 (`14px` / `600` / `1.4286`)
   - Stacks: system sans for body/heading; `"SF Mono", Monaco, Consolas, monospace` for code (`tabular-nums` for metrics/tables)
4. **Radius**:
   - `none = 0px`, `inner = 4px`, `element = 8px`, `container = 12px`, `page = 28px`, `full = 9999px`
   - Concentric nesting: `innerRadius = max(0px, outerRadius - padding)`
5. **Shadow, Elevation & Z-Index**:
   - `--shadow-low` (`0 1px 1px, 0 2px 8px`), `--shadow-med` (`0 1px 2px, 0 2px 12px`), `--shadow-high` (`0 2px 2px, 0 8px 24px`)
   - State rings: `--shadow-inset-hover`, `--shadow-inset-selected`, `--shadow-inset-success/warning/error`
   - Consolidate `z-index` into explicit tiers (e.g., base `0`, sticky `10`, dropdown/popover `20`, modal/drawer `30`, toast `40`) — eliminate arbitrary values like `9999`.

## Workflow

### Step 1: Audit Existing Styling Infrastructure

1. Inspect `package.json`, theme files, and global stylesheets to identify the active styling stack (CSS Variables, Tailwind CSS, SCSS/Less, or UI library theme providers such as Ant Design `ConfigProvider`, MUI `createTheme`, Element Plus CSS vars).
2. Scan for hardcoded colors (`#hex`, `rgb`, `hsl`), magic pixel sizes, inconsistent radii, and arbitrary `z-index` values.

### Step 2: Implement the Token Bridge Layer

Using the exact values from [references/tokens.md](./references/tokens.md):
1. Create/update the global CSS variables file (`:root` with `color-scheme: light dark` and `light-dark()` or `[data-theme="dark"]` fallback if legacy browser support is required).
2. Map tokens into `tailwind.config.*` (`theme.extend`) or existing UI library theme configs so existing components inherit the exact Astryx colors, spacing, typography, radii, and shadows natively.

### Step 3: Batch Replace Hardcoded Styles

Execute replacements incrementally in strict order:
1. Global base styles & UI library theme config
2. Shared/common UI components (styles/classes only)
3. Feature modules (batch by directory)

After each batch, run the project's build/typecheck command to ensure zero regressions.

### Step 4: Residual Audit & Visual Checklist

1. Search the codebase for remaining hardcoded hex colors, unmapped `px` values, and non-standard `z-index` declarations; report any leftovers.
2. Verify edge cases in modified areas:
   - Long-text truncation (`ellipsis` + tooltip)
   - Loading, empty, and error states
   - Light/dark mode contrast and concentric border-radius alignment
