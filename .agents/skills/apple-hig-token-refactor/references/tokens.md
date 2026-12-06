# Apple Liquid Glass & Monochrome Silver/Black Design Tokens

Exact design tokens combining Apple's **Space Black & Silver Titanium** monochrome palette with **Liquid Glass** optical materials, **Concentric Capsule/Squircle geometry**, and **SF Pro Dynamic Type**.

---

## 1. Color Tokens (Monochrome Space Black & Silver, Light / Dark)

Apple's flagship product aesthetic rejects loud blue/green brand fills in favor of **high-contrast Silver, Titanium, and Space Black**—reserving chroma strictly for functional status feedback.

### 1.1 Monochrome Accent & Surface Hierarchy

| Token (`--apple-...`) | Light Mode (Silver Daylight) | Dark Mode (Space Black) | Purpose |
| :--- | :--- | :--- | :--- |
| `--apple-accent` | `#1D1D1F` | `#F5F5F7` | Primary CTA buttons, active tabs, primary emphasis |
| `--apple-accent-hover` | `#000000` | `#FFFFFF` | Hover state for primary monochrome accent |
| `--apple-on-accent` | `#FFFFFF` | `#000000` | Text/icons on `--apple-accent` |
| `--apple-accent-muted` | `rgba(29, 29, 31, 0.08)` | `rgba(245, 245, 247, 0.12)` | Subtle active pills, secondary button fills |
| `--apple-bg-canvas` | `#F5F5F7` | `#000000` | Root application canvas (Apple Silver / Pure Black) |
| `--apple-bg-surface` | `#FFFFFF` | `#1C1C1E` | Primary solid cards & grouped panels |
| `--apple-bg-surface-secondary` | `#F7F7FA` | `#2C2C2E` | Nested containers, inset list rows (subtle, never muddy gray) |
| `--apple-bg-surface-tertiary` | `#EFEFF4` | `#3A3A3C` | Highest solid layer / hover well inside nested cards |

### 1.2 Alpha-Blended Labels & Hairlines (Glass-Ready)

| Token (`--apple-...`) | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--apple-label-primary` | `#1D1D1F` | `#F5F5F7` | Primary headings & body text |
| `--apple-label-secondary` | `rgba(29, 29, 31, 0.62)` | `rgba(245, 245, 247, 0.64)` | Subtitles, metadata, secondary descriptions |
| `--apple-label-tertiary` | `rgba(29, 29, 31, 0.32)` | `rgba(245, 245, 247, 0.34)` | Placeholders, disabled text |
| `--apple-separator` | `rgba(29, 29, 31, 0.12)` | `rgba(255, 255, 255, 0.14)` | Hairline dividers (`0.5px`–`1px`) |

### 1.3 Six-Tier Titanium Grays

| Token | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `--apple-gray-1` | `#8E8E93` | `#98989D` |
| `--apple-gray-2` | `#AEAEB2` | `#636366` |
| `--apple-gray-3` | `#C7C7CC` | `#48484A` |
| `--apple-gray-4` | `#D1D1D6` | `#3A3A3C` |
| `--apple-gray-5` | `#E5E5EA` | `#2C2C2E` |
| `--apple-gray-6` | `#F5F5F7` | `#1C1C1E` |

### 1.4 Functional Status Colors (Feedback & Metrics — Never Fluorescent)

Use **Accessible Text Variants** for text, numbers, and financial metrics on light backgrounds to avoid harsh fluorescent reds/greens on monochrome silver surfaces.

| Token | Light Mode | Dark Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--apple-status-success-text` | `#248A3D` | `#30D158` | Positive metrics, valid text (Apple Accessible Green) |
| `--apple-status-warning-text` | `#B25000` | `#FF9F0A` | Warning text (Apple Accessible Orange) |
| `--apple-status-error-text` | `#D70015` | `#FF453A` | Negative metrics, destructive text (Apple Accessible Red) |
| `--apple-status-success-bg` | `rgba(36, 138, 61, 0.09)` | `rgba(48, 209, 88, 0.14)` | Subtle pill/badge tint for positive status |
| `--apple-status-error-bg` | `rgba(215, 0, 21, 0.08)` | `rgba(255, 69, 58, 0.14)` | Small pill/badge tint ONLY (never full-width red alert banners) |
| `--apple-status-neutral` | `rgba(29, 29, 31, 0.62)` | `rgba(245, 245, 247, 0.64)` | Neutral zero metrics (`0.00%`) instead of red/green |
| `--apple-status-dot-success` | `#34C759` | `#30D158` | Tiny live indicator dots (`6px–8px` only) |
| `--apple-focus-ring` | `0 0 0 3.5px rgba(29, 29, 31, 0.12)` | `0 0 0 3.5px rgba(245, 245, 247, 0.18)` | Soft monochrome keyboard/input focus ring (pair with `1px solid rgba(29,29,31,0.45)`) |

---

## 2. Liquid Glass Materials (Optical Translucent Layers)

Liquid Glass requires **three coupled layers**: translucent backdrop refraction + specular rim border + inner top-edge highlight.

### 2.1 Standard Floating Glass (Navbars, Floating Toolbars, Capsules)

| Property | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `background` | `rgba(255, 255, 255, 0.68)` | `rgba(28, 28, 30, 0.58)` |
| `backdrop-filter` | `blur(24px) saturate(190%) brightness(1.03)` | `blur(24px) saturate(190%) brightness(1.08)` |
| `border` | `1px solid rgba(0, 0, 0, 0.06)` | `1px solid rgba(255, 255, 255, 0.16)` |
| `box-shadow` (Specular + Depth) | `inset 0 1px 0 0 rgba(255, 255, 255, 0.92), 0 4px 20px rgba(0, 0, 0, 0.04)` | `inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 12px 40px rgba(0, 0, 0, 0.45)` |

### 2.2 Elevated Glass (Popovers, Command Palettes, Floating Cards)

| Property | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `background` | `rgba(255, 255, 255, 0.88)` | `rgba(38, 38, 42, 0.86)` |
| `backdrop-filter` | `blur(32px) saturate(200%)` | `blur(32px) saturate(200%)` |
| `border` | `1px solid rgba(0, 0, 0, 0.08)` | `1px solid rgba(255, 255, 255, 0.20)` |
| `box-shadow` (Specular + Depth) | `inset 0 1px 0 0 rgba(255, 255, 255, 0.92), 0 16px 48px rgba(0, 0, 0, 0.12)` | `inset 0 1px 0 0 rgba(255, 255, 255, 0.26), 0 20px 56px rgba(0, 0, 0, 0.55)` |

*Note*: Autocomplete dropdowns & popovers floating over text MUST keep `>= 0.88` opacity (or `blur(32px)`) so underlying copy never bleeds through illegibly.

---

## 3. Spacing & Sizing Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--apple-spacing-1` | `4px` | Micro icon/badge gap |
| `--apple-spacing-2` | `8px` | Base tight gap |
| `--apple-spacing-3` | `12px` | Inner control padding |
| `--apple-spacing-4` | `16px` | Standard card inset |
| `--apple-spacing-5` | `20px` | Comfortable panel/sheet inset |
| `--apple-spacing-6` | `24px` | Modal & major section padding |
| `--apple-spacing-8` | `32px` | Layout group separation |
| `--apple-size-control-compact` | `34px` | Compact toolbar controls |
| `--apple-size-control-regular` | `42px` | Standard desktop/web interactive buttons & inputs |
| `--apple-size-control-touch` | `44px` | Minimum touch target & list row height |

---

## 4. Typography & Dynamic Type Scale (SF Pro)

- **Sans Stack**: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Arial, sans-serif`
- **Mono Stack**: `"SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace`
- **Numeric Precision**: Apply `font-variant-numeric: tabular-nums` to all numeric metrics, tables, and timestamps.

| Text Style | Size / Line Height | Default Weight | Emphasized Weight | Tracking (`letter-spacing`) |
| :--- | :--- | :--- | :--- | :--- |
| `large-title` | `34px` / `41px` | `400` | `700` | `-0.40px` |
| `title-1` | `28px` / `34px` | `400` | `700` | `-0.30px` |
| `title-2` | `22px` / `28px` | `400` | `700` | `-0.26px` |
| `title-3` | `20px` / `25px` | `400` | `600` | `-0.45px` |
| `headline` | `17px` / `22px` | `600` | `700` | `-0.43px` |
| `body` | `17px` / `22px` | `400` | `600` | `-0.43px` |
| `callout` | `16px` / `21px` | `400` | `600` | `-0.31px` |
| `subhead` | `15px` / `20px` | `400` | `600` | `-0.23px` |
| `footnote` | `13px` / `18px` | `400` | `600` | `-0.08px` |
| `caption-1` | `12px` / `16px` | `400` | `600` | `0px` |
| `caption-2` | `11px` / `13px` | `400` | `600` | `0.06px` |

---

## 5. Shape, Concentricity & Micro-Interaction Details

### 5.1 Continuous Corner Radii (Squircle & Capsule Architecture)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--apple-radius-xs` | `8px` | Nested badges, small inner items |
| `--apple-radius-sm` | `12px` | Inputs, compact cards, segmented items |
| `--apple-radius-md` | `16px` | Standard cards, floating panels |
| `--apple-radius-lg` | `24px` | Large feature cards, sheets, dialogs |
| `--apple-radius-xl` | `28px` | Top-level floating containers |
| `--apple-radius-capsule` | `9999px` | Primary CTA buttons, Liquid Glass floating navbars, toolbars, pills |

- **Concentric Rule**: Strictly compute nested radii as `innerRadius = max(0px, outerRadius - padding)` so inner and outer curves share a common center.
- **Squircle Enhancement**: Include `corner-shape: squircle;` alongside `border-radius` where supported.

### 5.2 Tactile Physics & Shadows

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--apple-shadow-card` | `0 1px 3px rgba(0, 0, 0, 0.04), 0 6px 16px rgba(0, 0, 0, 0.05)` | Light mode solid cards (Dark mode relies on `#1C1C1E` contrast + `1px solid rgba(255,255,255,0.08)`) |
| `--apple-press-scale` | `scale(0.97)` | Tactile `:active` press feedback (`transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1)`) |
