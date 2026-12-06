# Astryx Official Design Tokens Reference (Core 0.7.19)

Complete exact token values extracted from `@astryxdesign/cli@0.7.19`.
Use these exact values as the single source of truth when generating CSS variables, Tailwind theme configs, or UI library theme overrides.

---

## 1. Color Tokens (`light-dark()` Light / Dark Values)

### 1.1 Accent, Surface, Text, Icon, Border & Overlay

| Token | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--color-accent` | `#0064E0` | `#0171E3` | Primary brand accent fill |
| `--color-accent-muted` | `#0082FB33` | `#0082FB3F` | Subtle accent background |
| `--color-on-accent` | `#FFFFFF` | `#FFFFFF` | Text/icons on `--color-accent` |
| `--color-neutral` | `rgba(5, 54, 89, 0.1)` | `rgba(223, 226, 229, 0.2)` | Neutral subtle fill |
| `--color-background-body` | `#F1F4F7` | `#111112` | Page canvas background |
| `--color-background-surface` | `#FFFFFF` | `#1F1F22` | Standard elevated container |
| `--color-background-card` | `#FFFFFF` | `#1F1F22` | Card surface |
| `--color-background-popover` | `#FFFFFF` | `#28292C` | Popover / dropdown surface |
| `--color-background-muted` | `#0536590C` | `#1111127F` | Muted / secondary surface |
| `--color-background-inverted` | `#0A1317` | `#FFFFFF` | High-contrast inverted surface |
| `--color-background-error-inverted` | `#AA071E` | `#E3193B` | Inverted error surface |
| `--color-overlay` | `#01122866` | `#11111299` | Modal backdrop |
| `--color-overlay-hover` | `#0536590C` | `#FFFFFF0C` | Interactive hover tint |
| `--color-overlay-pressed` | `#05365919` | `#FFFFFF19` | Interactive active/pressed tint |
| `--color-tint-hover` | `black` | `white` | Hover tint base |
| `--color-text-primary` | `#0A1317` | `#DFE2E5` | Primary body & heading text |
| `--color-text-secondary` | `#445564` | `#B0B5BB` | Secondary / supporting text |
| `--color-text-disabled` | `#A4B0BC` | `#6F747C` | Disabled text |
| `--color-text-accent` | `#0064E0` | `#3E9EFB` | Links & accented text |
| `--color-on-dark` | `#FFFFFF` | `#FFFFFF` | Text fixed on dark surfaces |
| `--color-on-light` | `#000000` | `#000000` | Text fixed on light surfaces |
| `--color-icon-primary` | `#0A1317` | `#DFE2E5` | Primary icons |
| `--color-icon-secondary` | `#4E606F` | `#AAAFB5` | Secondary icons |
| `--color-icon-disabled` | `#A4B0BC` | `#6F747C` | Disabled icons |
| `--color-icon-accent` | `#0064E0` | `#2694FE` | Accented icons |
| `--color-border` | `#05365919` | `#F2F4F619` | Default subtle divider/card border |
| `--color-border-emphasized` | `#CCD3DB` | `#494D53` | Stronger structural border |
| `--color-border-control` | `#878D95` | `#666A70` | Input, checkbox, radio borders |
| `--color-skeleton` | `#CCD3DB` | `#5A5E66` | Skeleton loading placeholder |
| `--color-track` | `#CCD3DB` | `#5A5E66` | Progress/slider track |
| `--color-shadow` | `rgba(5, 54, 89, 0.1)` | `rgba(0, 0, 0, 0.3)` | Base shadow tint |

### 1.2 Semantic Status Colors

| Token | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `--color-info` | `#0064E0` | `#0064E0` |
| `--color-info-muted` | `#0082FB33` | `#0082FB3F` |
| `--color-on-info` | `#FFFFFF` | `#FFFFFF` |
| `--color-text-info` / `--color-icon-info` / `--color-border-info` / `--color-on-info-muted` | `var(--color-text-blue)` (`#042F97`) | `var(--color-text-blue)` (`#AFD7FF`) |
| `--color-success` | `#0D8626` | `#0D8626` |
| `--color-success-muted` | `#0B991F33` | `#0B991F3F` |
| `--color-on-success` | `#FFFFFF` | `#FFFFFF` |
| `--color-text-success` / `--color-icon-success` / `--color-border-success` / `--color-on-success-muted` | `var(--color-text-green)` (`#09441F`) | `var(--color-text-green)` (`#A5F690`) |
| `--color-warning` | `#E9AF08` | `#F2C00B` |
| `--color-warning-muted` | `#E2A40033` | `#E2A4003F` |
| `--color-on-warning` | `#0A1317` | `#0A1317` |
| `--color-text-warning` / `--color-icon-warning` / `--color-border-warning` / `--color-on-warning-muted` | `var(--color-text-yellow)` (`#753F07`) | `var(--color-text-yellow)` (`#FBCE03`) |
| `--color-error` | `#E3193B` | `#F5394F` |
| `--color-error-muted` | `#E3193B33` | `#F5394F3F` |
| `--color-on-error` | `#FFFFFF` | `#0A1317` |
| `--color-text-error` / `--color-icon-error` / `--color-border-error` / `--color-on-error-muted` | `var(--color-text-red)` (`#7B0210`) | `var(--color-text-red)` (`#FFB2B8`) |

### 1.3 Extended Color Palette (Tags / Badges / Status Mapping)

| Hue | `--color-background-<hue>` (L / D) | `--color-border-<hue>` (L / D) | `--color-icon-<hue>` (L / D) | `--color-text-<hue>` (L / D) |
| :--- | :--- | :--- | :--- | :--- |
| `blue` | `#0171E333` / `#0171E333` | `#0064E0` / `#2694FE` | `#0064E0` / `#2694FE` | `#042F97` / `#AFD7FF` |
| `cyan` | `#03A7D733` / `#03A7D733` | `#089DD0` / `#0171A4` | `#00ACC1` / `#26C6DA` | `#014975` / `#A1EEF9` |
| `gray` | `#0A131733` / `#666A724C` | `#647685` / `#748695` | `#4E606F` / `#AAAFB5` | `#0A1317` / `#E7EAED` |
| `green` | `#24BB5E33` / `#24BB5E33` | `#0D8626` / `#0B991F` | `#0D8626` / `#26A756` | `#09441F` / `#A5F690` |
| `orange` | `#F2790233` / `#F2790233` | `#EB6E00` / `#B34A01` | `#E9690B` / `#FB8C00` | `#6B2203` / `#FDB876` |
| `pink` | `#E638B333` / `#E638B333` | `#F351C0` / `#C02294` | `#C2185B` / `#EC407A` | `#650053` / `#FEADE3` |
| `purple` | `#7952FF33` / `#7952FF33` | `#9081FF` / `#7340FE` | `#5B08D8` / `#7952FF` | `#3E0697` / `#B3B0FE` |
| `red` | `#E3193B33` / `#E3193B33` | `#E3193B` / `#F5394F` | `#D31130` / `#E3193B` | `#7B0210` / `#FFB2B8` |
| `teal` | `#0DB7AF33` / `#0DB7AF33` | `#08A3A3` / `#08767D` | `#009688` / `#26A69A` | `#083943` / `#40DCCD` |
| `yellow` | `#E2A40033` / `#E2A40033` | `#C58600` / `#B47700` | `#FBC02D` / `#FFEE58` | `#753F07` / `#FBCE03` |

---

## 2. Spacing & Sizing Tokens

### 2.1 Spacing Scale (4px Base Unit)

| Token | Value (`rem`) | Equivalent (`16px` root) |
| :--- | :--- | :--- |
| `--spacing-0` | `0rem` | `0px` |
| `--spacing-0-5` | `0.125rem` | `2px` |
| `--spacing-1` | `0.25rem` | `4px` |
| `--spacing-1-5` | `0.375rem` | `6px` |
| `--spacing-2` | `0.5rem` | `8px` |
| `--spacing-3` | `0.75rem` | `12px` |
| `--spacing-4` | `1rem` | `16px` |
| `--spacing-5` | `1.25rem` | `20px` |
| `--spacing-6` | `1.5rem` | `24px` |
| `--spacing-7` | `1.75rem` | `28px` |
| `--spacing-8` | `2rem` | `32px` |
| `--spacing-9` | `2.25rem` | `36px` |
| `--spacing-10` | `2.5rem` | `40px` |
| `--spacing-11` | `2.75rem` | `44px` |
| `--spacing-12` | `3rem` | `48px` |

### 2.2 Control Heights & Border Width

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--size-element-sm` | `28px` | Compact buttons, inputs, selectors |
| `--size-element-md` | `32px` | Default buttons, inputs, selectors |
| `--size-element-lg` | `36px` | Large buttons, inputs, selectors |
| `--border-width` | `1px` | Standard card and input border width |

---

## 3. Typography & Type Scale Tokens

### 3.1 Font Families & Weights

| Token | Value |
| :--- | :--- |
| `--font-family-body` | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` |
| `--font-family-heading` | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` |
| `--font-family-code` | `"SF Mono", Monaco, Consolas, monospace` |
| `--font-weight-normal` | `400` |
| `--font-weight-medium` | `500` |
| `--font-weight-semibold` | `600` |
| `--font-weight-bold` | `700` |

### 3.2 Geometric Font Size Scale (`round(14 × 1.2^step)`)

| Token | Value (`rem`) | Approx (`16px` root) |
| :--- | :--- | :--- |
| `--font-size-4xs` | `0.375rem` | `6px` |
| `--font-size-3xs` | `0.4375rem` | `7px` |
| `--font-size-2xs` | `0.5rem` | `8px` |
| `--font-size-xs` | `0.625rem` | `10px` |
| `--font-size-sm` | `0.75rem` | `12px` |
| `--font-size-base` | `0.875rem` | `14px` |
| `--font-size-lg` | `1.0625rem` | `17px` |
| `--font-size-xl` | `1.25rem` | `20px` |
| `--font-size-2xl` | `1.5rem` | `24px` |
| `--font-size-3xl` | `1.8125rem` | `29px` |
| `--font-size-4xl` | `2.1875rem` | `35px` |
| `--font-size-5xl` | `2.625rem` | `42px` |

### 3.3 Semantic Type Scale (Coupled Size + Weight + Line Height)

| Role | Size Token | Weight Token | Line Height (`leading`) |
| :--- | :--- | :--- | :--- |
| `display-1` | `var(--font-size-5xl)` (`2.625rem`) | `var(--font-weight-normal)` (`400`) | `1.2381` |
| `display-2` | `var(--font-size-4xl)` (`2.1875rem`) | `var(--font-weight-normal)` (`400`) | `1.2571` |
| `display-3` | `var(--font-size-3xl)` (`1.8125rem`) | `var(--font-weight-normal)` (`400`) | `1.2414` |
| `heading-1` | `var(--font-size-2xl)` (`1.5rem`) | `var(--font-weight-semibold)` (`600`) | `1.3333` |
| `heading-2` | `var(--font-size-xl)` (`1.25rem`) | `var(--font-weight-semibold)` (`600`) | `1.4` |
| `heading-3` | `var(--font-size-lg)` (`1.0625rem`) | `var(--font-weight-semibold)` (`600`) | `1.4118` |
| `heading-4` | `var(--font-size-base)` (`0.875rem`) | `var(--font-weight-semibold)` (`600`) | `1.4286` |
| `heading-5` | `var(--font-size-sm)` (`0.75rem`) | `var(--font-weight-semibold)` (`600`) | `1.6667` |
| `heading-6` | `var(--font-size-xs)` (`0.625rem`) | `var(--font-weight-semibold)` (`600`) | `1.6` |
| `large` | `var(--font-size-lg)` (`1.0625rem`) | `var(--font-weight-semibold)` (`600`) | `1.4118` |
| `body` | `var(--font-size-base)` (`0.875rem`) | `var(--font-weight-normal)` (`400`) | `1.4286` |
| `label` | `var(--font-size-base)` (`0.875rem`) | `var(--font-weight-medium)` (`500`) | `1.4286` |
| `code` | `var(--font-size-base)` (`0.875rem`) | `var(--font-weight-normal)` (`400`) | `1.4286` |
| `supporting` | `var(--font-size-sm)` (`0.75rem`) | `var(--font-weight-normal)` (`400`) | `1.6667` |

---

## 4. Radius Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--radius-none` | `0px` | Sharp edges |
| `--radius-inner` | `4px` | Nested/inner elements inside controls or cards |
| `--radius-element` | `8px` | Interactive controls (buttons, inputs, selects) |
| `--radius-container` | `12px` | Content containers (cards, panels, dialogs) |
| `--radius-chat` | `var(--radius-container)` | Chat bubbles (`12px`) |
| `--radius-page` | `28px` | Page-level outer containers |
| `--radius-full` | `9999px` | Pills, badges, avatars |

*Concentric Rule*: When nesting rounded elements, enforce `innerRadius = max(0px, outerRadius - padding)`.

---

## 5. Shadow, Elevation & State Ring Tokens

| Token | Value | Layer / Usage |
| :--- | :--- | :--- |
| `--shadow-low` | `0px 1px 1px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 2px 8px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2))` | Cards, subtle floating surfaces |
| `--shadow-med` | `0px 1px 2px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 2px 12px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2))` | Dropdowns, popovers, menus |
| `--shadow-high` | `0px 2px 2px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.2)), 0px 8px 24px light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3))` | Modals, drawers, top overlays |
| `--shadow-inset-hover` | `inset 0px 0px 0px 2px light-dark(rgba(5, 54, 89, 0.15), rgba(223, 226, 229, 0.2))` | Input/control hover ring |
| `--shadow-inset-selected` | `inset 0px 0px 0px 2px rgba(1, 113, 227, 0.5)` | Selected state ring |
| `--shadow-inset-success` | `inset 0px 0px 0px 2px rgba(38, 167, 86, 0.3)` | Success validation ring |
| `--shadow-inset-warning` | `inset 0px 0px 0px 2px rgba(226, 164, 0, 0.3)` | Warning validation ring |
| `--shadow-inset-error` | `inset 0px 0px 0px 2px rgba(227, 25, 59, 0.3)` | Error validation ring |
