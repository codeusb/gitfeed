---
name: apple-hig-token-refactor
description: >-
  Use this skill when the user asks to refactor or unify a project's UI design
  system, CSS variables, Tailwind theme, or visual tokens based on Apple's Human
  Interface Guidelines (HIG), Liquid Glass materials, and monochrome Space Black
  & Silver aesthetics without replacing existing UI components or business logic.
---

# Apple Liquid Glass & Monochrome Silver/Black Refactor (No-Component-Swap)

Refactor the project's visual design system using **Apple's Monochrome Space Black / Silver**
palette and **Liquid Glass** design language while strictly preserving existing UI
component libraries, DOM structures, component APIs, and business logic.

## Core Constraints

1. **Tokens Only, Never Swap Components**:
   - Do NOT replace existing UI component primitives or alter component tags, props interfaces, data flow, or business logic.
2. **Unmistakable Apple Craft (No Generic Blue/Flat Fallbacks)**:
   - Always use the exact values in [references/tokens.md](./references/tokens.md).
   - **Bold Monochrome Identity**: Primary accents and CTAs MUST use **Space Black (`#1D1D1F`)** in Light Mode and **Silver White (`#F5F5F7`)** in Dark Mode—NOT generic blue or green. Reserve color strictly for functional status states (`error`, `warning`, `success`).
   - **True Liquid Glass**: Floating bars, navs, toolbars, and popovers MUST combine translucent refraction (`backdrop-filter: blur(24px) saturate(190%)`), subtle outer rim definition (`1px solid rgba(0,0,0,0.06)` light / `rgba(255,255,255,0.16)` dark), and top-edge inner highlights (`inset 0 1px 0 rgba(255,255,255,0.92)` / `0.22`) so glass never disappears into light silver backgrounds.
   - **Crisp Nested Surfaces (No Muddy Gray Blocks)**: Nested list items or sub-cards inside a `#FFFFFF` surface MUST use crisp `#F7F7FA` (paired with `1px solid rgba(0,0,0,0.05)`) or transparent + `0.5px` hairline dividers—never heavy/muddy `#EBEBF0` gray blocks.
   - **Accessible Non-Fluorescent Status Text**: Use Apple HIG Accessible colors for text/metrics (`#248A3D` green, `#D70015` red, `#B25000` orange in Light Mode)—never raw fluorescent `#34C759` or `#FF3B30` on white/silver backgrounds. Zero values (`0.00%`) MUST stay neutral secondary gray, never red/green.
   - **Calm Error Containers**: Avoid full-width red-tinted error boxes; render error/empty states on crisp `#F7F7FA` / `#2C2C2E` surfaces with a `1px` subtle border and a small status dot or pill CTA.
   - **Concentric Capsules & Squircles**: Use pill capsules (`9999px`) for floating navs and primary buttons, `16px–28px` continuous radii for cards/dialogs, and enforce `innerRadius = max(0px, outerRadius - padding)`.

## Quick Reference: Five-Atom Baseline

Read [references/tokens.md](./references/tokens.md) for the complete 100% token table (all 6 titanium grays, Liquid Glass recipes, 11 Dynamic Type steps, and micro-physics). Core defaults at a glance:

1. **Color & Liquid Glass (Light Silver / Dark Space Black)**:
   - Monochrome Accent: `#1D1D1F` / `#F5F5F7` (`on-accent` `#FFFFFF` / `#000000`), hover `#000000` / `#FFFFFF`
   - Surfaces: Canvas `#F5F5F7` / `#000000`, Solid Card `#FFFFFF` / `#1C1C1E`, Nested Sub-Card `#F7F7FA` / `#2C2C2E`
   - Alpha Labels (glass-ready): Primary `#1D1D1F` / `#F5F5F7`, Secondary `rgba(29,29,31,0.62)` / `rgba(245,245,247,0.64)`, Hairline `rgba(29,29,31,0.12)` / `rgba(255,255,255,0.14)`
   - Liquid Glass (`floating`): `rgba(255,255,255,0.68)` / `rgba(28,28,30,0.58)` + `blur(24px) saturate(190%)` + subtle rim border + `inset 0 1px 0` highlight
   - Functional Status Text Only: Success `#248A3D`/`#30D158`, Warning `#B25000`/`#FF9F0A`, Error `#D70015`/`#FF453A` (tiny live dots only: `#34C759`)
2. **Spacing & Sizing**:
   - 4pt micro / 8pt macro + `16px` card inset, `20–24px` sheet/modal inset
   - Control heights: `34px` (compact), `42px` (regular), `44px` (minimum touch target)
3. **Typography & Dynamic Type (SF Pro)**:
   - Stacks: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", sans-serif`; Mono `"SF Mono", ui-monospace, Menlo, monospace`
   - 11-tier scale: `large-title` (`34/41px`), `title-1` (`28/34px`), `title-2` (`22/28px`), `title-3` (`20/25px`), `headline` (`17/22px` `600`), `body` (`17/22px` `400`), `subhead` (`15/20px`), `footnote` (`13/18px`), `caption-1` (`12/16px`), `caption-2` (`11/13px`)
   - Optical negative tracking (`-0.23px` to `-0.45px`) + `font-variant-numeric: tabular-nums`
4. **Shape, Capsules & Concentricity**:
   - `xs 8px`, `sm 12px` (inputs), `md 16px` (cards), `lg 24px` (sheets/dialogs), `xl 28px`, `capsule 9999px` (primary buttons, floating glass navbars, pills)
   - Concentric nesting: `innerRadius = max(0px, outerRadius - padding)` + `corner-shape: squircle` where supported
5. **Elevation, Specular Highlights & Tactile Physics**:
   - Depth via Liquid Glass specular rims + wide diffuse shadows (`0 8px 32px rgba(0,0,0,0.08)` light / `0 12px 40px rgba(0,0,0,0.45)` dark)
   - Tactile active press: `transform: scale(0.97)` (`160ms cubic-bezier(0.22, 1, 0.36, 1)`)
   - Monochrome focus ring: `0 0 0 3px rgba(29,29,31,0.25)` / `rgba(245,245,247,0.30)`
   - Explicit `z-index` tiers (`0` base, `10` sticky glass bar, `20` popover, `30` sheet/modal, `40` HUD/toast)

## Workflow

### Step 1: Audit Existing Styling Infrastructure

1. Inspect `package.json`, theme files, and global stylesheets to identify the active styling stack (CSS Variables, Tailwind CSS, SCSS/Less, or UI library theme providers).
2. Identify generic blue/purple brand fills, opaque flat navbars, sharp corners, and harsh opaque borders that clash with Apple's Monochrome + Liquid Glass aesthetic.

### Step 2: Implement the Liquid Glass & Monochrome Token Layer

Using the exact values from [references/tokens.md](./references/tokens.md):
1. Create/update global CSS variables (`--apple-*`) and reusable Liquid Glass utility classes/mixins (combining `backdrop-filter`, specular `border`, and `inset` top highlight).
2. Map tokens into `tailwind.config.*` or UI library theme configs—switching primary accents to `#1D1D1F` / `#F5F5F7`, floating bars to Liquid Glass capsules (`9999px`), and cards/modals to `16px–24px` concentric radii.

### Step 3: Batch Replace Hardcoded Styles

Execute replacements incrementally in strict order:
1. Global base styles & UI library theme config
2. Shared/common UI components (styles/classes only; apply Liquid Glass surfaces, monochrome CTAs, `tabular-nums`, `:active` scale, and concentric radii)
3. Feature modules (batch by directory)

After each batch, run the project's build/typecheck command to ensure zero regressions.

### Step 4: Residual Audit & Visual Checklist

1. Search the codebase for remaining hardcoded hex colors, non-monochrome decorative accents, unmapped `px` values, and non-standard `z-index` declarations; report any leftovers.
2. Verify Apple-grade detail polish:
   - **Liquid Glass & Popovers**: Sticky glass bars refract scrolling content cleanly; floating popovers/autocompletes (`>= 0.88` opacity + `blur(32px)`) never let underlying text bleed through.
   - **Controls & Inputs**: No double chevrons on `<select>` (never embed literal `▼` inside option text when a native/custom chevron exists); focused inputs use soft `0 0 0 3.5px` rings instead of harsh thick black outlines; pre-filled inputs always have visible field labels (never rely solely on `placeholder`).
   - **Responsive & Grid Hygiene**: Filtered single-card/single-chart views expand to `1fr` full width (never stranded in a 1/3 column); label + control pairs stay wrapped together (`inline-flex; flex-wrap: nowrap`) so labels never orphan on mobile.
   - **Monochrome Charts & Data**: Multi-series monochrome lines (`#1D1D1F`, `#8E8E93`, `#AEAEB2`) use stroke-width/dash differentiation (`2px` solid / `1.5px` solid / `1.5px` dashed) so crossings stay legible; zero metrics (`0.00%`) stay neutral gray.
   - **Edge Cases**: Nested radii obey `innerRadius = max(0px, outerRadius - padding)`, long-text truncation (`ellipsis` + tooltip), and Light/Dark contrast.
