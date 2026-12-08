# Sambayan — Mobile Design System (`DESIGN.md`)

**Version:** 2.3.0  
**Product:** Sambayan (Barangay Resident Services & Civic Engagement App)  
**Target Stack:** React Native (Expo SDK 58, Android), TypeScript, Material Design 3 (Custom Theme Tokens via `StyleSheet`), `lucide-react-native`  
**Aesthetic Direction:** Dual-Mode Material 3 Bento · 80/15/5 Color Architecture · Airy Layout & Strict Visual Hygiene  

---

## 1. Design Philosophy & Visual Synthesis

**Sambayan** combines modern bento precision with approachable, high-trust local barangay governance. The system is built around an **80 / 15 / 5 color architecture** and supports both **Dark Mode (Carbon Obsidian)** and **Light Mode (Cool Mist)** natively while enforcing generous whitespace and strict UI restraint:

1. **80% Tonal Neutral Surfaces:** Deep Carbon Obsidian (`#0B0D0F` → `#14171B` → `#1C2026`) in Dark Mode and Cool Architectural Gray (`#F3F4F6` → `#FFFFFF` → `#E5E7EB`) in Light Mode create calm, glare-resistant readability with zero decorative noise.
2. **15% Transactional Green:** Dual-luminance green reserves high-contrast **Signal Green (`#4ADE80`)** for dark surfaces/floating docks and **Forest Green (`#146C34`)** for light surfaces—strictly representing resident actions (*Request Document*, *Verified Resident*, *Submit*, *Resolved*).
3. **5% Civic Information Accent:** **Warm Sand Gold (`#F5CE62` dark / `#9A6700` light)** visually separates public announcements, barangay assemblies, and directory advisories from transactional green tasks without introducing purple/violet hues onto cards.
4. **Generous Air & Breathing Room:** Every screen prioritizes open negative space, wide vertical section rhythm (`24px–28px`), spacious internal card padding (`20px–24px`), and restrained data density so residents of all ages can scan comfortably without feeling cramped.
5. **Material Design 3 Ergonomics:** Flat tonal elevation (`1px` uniform perimeter borders), minimum `44dp–48dp` touch targets, spring press physics, text-only button clarity, uniform `lucide-react-native` vector iconography, and a floating pill bottom navigation dock (`borderRadius: 9999`).

---

## 2. Hard Design Restrictions & Anti-Patterns (Non-Negotiable)

Every screen, component, and pull request for **Sambayan** must strictly pass these **9 visual restrictions**:

1. **No Emojis or Icons on Buttons:** All labeled action buttons (primary CTAs, secondary buttons, filter pills, and sheet submit actions) must be **text-only**. Do not place leading or trailing icons (`+`, arrows, checkmarks, QR glyphs) or emojis inside labeled buttons. *(Exception: Dedicated icon-only navigation controls such as the top notification bell, modal close `X`, or bottom navigation dock tabs.)*
2. **No Purple on Cards:** Never use purple, violet, indigo, or periwinkle fills, gradients, borders, or badges on cards. Use **Warm Sand Gold (`#F5CE62` / `#9A6700`)** for the 5% civic information accent alongside Carbon Obsidian, Cool Gray, and Green.
3. **No Colored Left/Top Accent Stripes on Rounded Cards:** Do not add thick colored edge bars (`borderLeftWidth: 4`) onto rounded cards or toasts—they clash with corner radii and create awkward clipping. Communicate status cleanly through uniform `1px` perimeter borders and semantic text pills.
4. **No Decorative Badges or Meaningless Dots:** Every badge, pill, or indicator dot must represent a real, actionable system state (e.g., `Ready for Pickup`, `In Review`, `Open Hazard`, `Verified Resident`). Never add pulsing dots, empty status circles, or decorative pill tags purely for visual filler.
5. **No Monospace Labels or Inputs:** All UI labels, form field labels, input values, placeholders, timestamps, reference codes, and fee amounts must use the primary sans-serif family (`Plus Jakarta Sans` with `tabular-nums` where numeric alignment is needed). Never use monospace fonts (`JetBrains Mono`, `Courier`, `Space Mono`) anywhere in the interface.
6. **No Emojis as Icons:** Never render Unicode emojis (🏛️, 📄, 🚨, ✅, 📍) as UI icons, category markers, or illustrations. Use **`lucide-react-native`** vector icons exclusively for all standalone iconography.
7. **No Generic Placeholders for Avatars, Logos, or Images:** Never ship empty gray silhouette circles, blank boxes, or generic `"Image"` placeholders. Always render authentic barangay seals/crests, real resident photography or typographic monogram avatars (`MS`, `AR`) paired with role metadata, and real local facility imagery.
8. **No Glows, Neon Halos, or Grid Lines on Dark Surfaces:** Dark Mode (`#0B0D0F` / `#14171B`) must remain flat, matte, and architectural. Never apply radial neon glows, outer `box-shadow` halos, drop-shadow bloom, or decorative wireframe grid backgrounds.
9. **Generous Air & Whitespace (Zero Cramped Layouts):** Maintain at least **30–35% open negative space** across every viewport. Never pack cards edge-to-edge or stack dense metadata rows without breathing room:
   * **Screen Horizontal Margins:** Minimum `20px–24px` (`space.xl` / `space.xxl`) on all viewports.
   * **Card Internal Padding:** Minimum `20px` (`space.xl`) on standard bento cards and `24px` (`space.xxl`) on Hero cards and bottom sheets.
   * **Section & Stack Rhythm:** Minimum `24px` (`space.xxl`) vertical gap between major dashboard sections and `16px` (`space.lg`) between stacked cards.
   * **Card Content Cap:** Limit any single card to a maximum of **3 distinct visual groups** (e.g., Header/Status row, Primary Title + 2-line summary, and Footer action/metadata) separated by `12px–16px` vertical gaps.
   * **Touch Target Separation:** Keep at least `12px` (`space.md`) of open space between interactive buttons, filter pills, and form fields so taps never feel crowded.

---

## 3. Color System & Semantic Tokens (Dual-Mode)

All pairings meet or exceed **WCAG AA/AAA** contrast ratios. Vibrant **Signal Green (`#4ADE80`)** is paired with deep forest-black ink (`#052410`), while light surfaces use **Forest Green (`#146C34`)** with `#FFFFFF` ink. Purple/violet is completely excluded.

### 3.1 Dark Mode Tokens (Primary Default — Carbon Obsidian)

| Token Name | Hex | Role & Usage | Contrast Check |
| :--- | :--- | :--- | :--- |
| `surface.canvas` | `#0B0D0F` | Primary app background (matte Carbon Obsidian) | Base canvas |
| `surface.level1` | `#14171B` | Elevated bento cards, bottom sheets, list containers | Tonal step 1 |
| `surface.level2` | `#1C2026` | Nested sub-cards, form inputs, inactive filter pills, floating dock | Tonal step 2 |
| `surface.level3` | `#252B34` | Progress tracks, toggle tracks, pressed states | Tonal step 3 |
| `border.hairline` | `#262B33` | Uniform `1px` perimeter card border on `level1` | Subtle edge |
| `border.subtle` | `#2E343E` | Uniform `1px` border on `level2` inputs and floating dock | Elevated edge |
| `ink.primary` | `#F9FAFB` | Primary headings, card titles, active body copy | `18.1:1` on `#0B0D0F` (AAA) |
| `ink.secondary` | `#9CA3AF` | Subtitles, office hours, metadata, inactive tab icons | `7.3:1` on `#0B0D0F` (AAA) |
| `ink.muted` | `#6B7280` | Placeholders, timestamps, reference IDs | `4.6:1` on `#0B0D0F` (AA) |
| `accent.green` | `#4ADE80` | Signal Green — primary text-only CTAs, active tab pill, progress fill | `11.1:1` w/ `#052410` (AAA) |
| `accent.onGreen` | `#052410` | Deep forest-black label text inside `accent.green` buttons | `11.1:1` contrast |
| `accent.greenContainer` | `#112A1B` | Soft green badge & icon container (`ink`: `#4ADE80`) | `8.4:1` text-on-fill |
| `accent.civic` | `#F5CE62` | Warm Sand Gold — bulletin links, directory roles, assembly tags | `11.6:1` on `#0B0D0F` (AAA) |
| `accent.onCivic` | `#1F1600` | Deep umber ink on solid `accent.civic` fills | `11.6:1` contrast |
| `accent.civicContainer` | `#2A2210` | Soft warm gold badge & icon container (`ink`: `#F5CE62`) | `8.9:1` text-on-fill |

### 3.2 Light Mode Tokens (Daylight High-Contrast — Cool Mist)

| Token Name | Hex | Role & Usage | Contrast Check |
| :--- | :--- | :--- | :--- |
| `surface.canvas` | `#F3F4F6` | Primary app background (Cool Architectural Gray) | Base canvas |
| `surface.level1` | `#FFFFFF` | Elevated bento cards, bottom sheets, announcement cards | `19.3:1` w/ `ink.primary` |
| `surface.level2` | `#E5E7EB` | Nested sub-cards, form inputs, inactive filter pills | Tonal step 1 |
| `surface.level3` | `#D1D5DB` | Progress tracks, dividers, toggle tracks | Tonal step 2 |
| `surface.inverse` | `#0D0F10` | Digital Resident ID card & floating bottom navigation dock | `19.3:1` on `#FFFFFF` |
| `border.hairline` | `#D1D5DB` | Uniform `1px` perimeter card hairline | Crisp edge |
| `ink.primary` | `#0D0F10` | Primary headings, card titles, body copy | `19.3:1` on `#FFFFFF` (AAA) |
| `ink.secondary` | `#4B5563` | Subtitles, office hours, metadata | `6.9:1` on `#F3F4F6` (AA+) |
| `ink.muted` | `#6B7280` | Placeholders, timestamps, reference IDs | `4.8:1` on `#FFFFFF` (AA) |
| `accent.green` | `#146C34` | Forest Green — primary text-only CTAs, active filter chips, progress fill | `6.5:1` on `#FFFFFF` (AA+) |
| `accent.onGreen` | `#FFFFFF` | Pure white label text inside `accent.green` buttons | `6.5:1` contrast |
| `accent.greenContainer` | `#DCFCE7` | Soft green badge & approved status fill (`ink`: `#0B3D1D`) | `11.8:1` text-on-fill |
| `accent.civic` | `#9A6700` | Deep Ochre Gold — bulletin links, directory roles, advisory tags | `5.1:1` on `#FFFFFF` (AA) |
| `accent.onCivic` | `#FFFFFF` | Pure white text on solid `accent.civic` fills | `5.1:1` contrast |
| `accent.civicContainer` | `#FEF3C7` | Soft warm gold badge & icon container (`ink`: `#451A03`) | `12.8:1` text-on-fill |

### 3.3 Semantic Civic Status Tokens

| Civic Status | Dark Bg / Ink | Light Bg / Ink | Application |
| :--- | :--- | :--- | :--- |
| **Ready / Approved / Resolved** | `#112A1B` / `#4ADE80` | `#DCFCE7` / `#0B3D1D` | Signed clearance ready for pickup; resolved neighborhood issue |
| **In Review / In Progress** | `#2B2110` / `#FBBF24` | `#FEF3C7` / `#B45309` | Document verification, Captain's signature, or crew dispatched |
| **Open / Urgent Alert** | `#2D1418` / `#F87171` | `#FEE2E2` / `#B91C1C` | Active safety hazard, emergency hotline badge, flood/power alert |

---

## 4. Typography Scale (Generous Line Heights & Strict Sans-Serif)

**Font Families:**
* **All UI Text, Labels, Inputs & Numeric Codes:** `Plus Jakarta Sans` (`700` Bold, `600` SemiBold, `500` Medium, `400` Regular) with `fontVariant: ['tabular-nums']` for reference IDs, dates, and fees.
* **Line-Height Breathing Room:** Body copy uses `1.5x–1.55x` line heights so multi-line announcements and descriptions never feel vertically compressed.
* **Strictly Prohibited:** `JetBrains Mono`, `Space Mono`, `Roboto Mono`, or system monospace fonts.

| Token | Size / Line Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `type.displayWelcome` | `40px` / `46px` | `800` (ExtraBold) | `-1.2px` | Full-bleed Welcome screen hero headline |
| `type.displayHero` | `24px` / `32px` | `700` (Bold) | `-0.6px` | Resident greeting (`"Magandang araw, Mateo"`) |
| `type.titleScreen` | `20px` / `28px` | `700` (Bold) | `-0.4px` | Screen headers (*Document Requests*, *Community Reports*) |
| `type.titleCard` | `16px` / `24px` | `700` (Bold) | `-0.3px` | Hero pass name, bento card headlines |
| `type.bodyLead` | `17px` / `25px` | `500` (Medium) | `-0.2px` | Welcome screen lead subheadline |
| `type.bodyLarge` | `15px` / `24px` | `500` (Medium) | `-0.1px` | Bulletin full-text reader, primary descriptions |
| `type.bodyMedium` | `13px` / `20px` | `400` (Regular) | `0px` | Card summaries, address lines, form helper text |
| `type.labelLarge` | `13px` / `18px` | `700` (Bold) | `0px` | Text-only CTA buttons, active filter pills, active tab label |
| `type.labelSmall` | `11px` / `16px` | `700` (Bold) | `0.4px` | Meaningful state badges, category tags, micro-headers |
| `type.numericCode` | `12px` / `18px` | `600` (SemiBold) | `0.2px` | Resident ID (`SB-2026-0842`), tracking codes (`REQ-2026-104`), fees (`₱50.00`) in `Plus Jakarta Sans` tabular-nums |

---

## 5. Iconography Specification (`lucide-react-native`)

**Standard Library:** **`lucide-react-native`** paired with **`react-native-svg`** (`npx expo install lucide-react-native react-native-svg`). Do not mix icon packs (`@expo/vector-icons`, FontAwesome, custom mismatched SVGs) or use Unicode emojis.

### 5.1 Scale & Stroke Standardization

| Context | Icon Size | Stroke Width | Container & Breathing Room | Color Token |
| :--- | :--- | :--- | :--- | :--- |
| **Floating Bottom Navigation Dock** | `22px` | `2.0px` (Active) / `1.75px` (Inactive) | `44px` minimum touch pill; `8px` gap to active tab label | `accent.onGreen` (Active) / `ink.secondary` (Inactive) |
| **Bento Card Leading Badge** | `20px` | `1.75px` | `44px × 44px` circular tonal container (`accent.greenContainer` or `accent.civicContainer`) | `accent.green` or `accent.civic` |
| **Header / Modal Utility Triggers** | `20px` | `1.75px` | `44px × 44px` circular `surface.level2` button (`Bell`, `X` close) | `ink.primary` |
| **Compact Row Leading Icon** | `18px` | `1.75px` | `38px × 38px` circular container with `12px` gap to adjacent text | Semantic container ink |

### 5.2 Placement Governance
* **Permitted Only In:** Floating bottom navigation dock tabs, unlabeled circular utility triggers (`Bell`, `X`), and leading circular bento card badges.
* **Strictly Prohibited In:** Any labeled action button (`"Show QR Pass"`, `"New Request"`, `"Report Issue"`, `"Submit Document Request"`, `"Confirm Issue"`, `"Copy ID"`), filter pills, or inline text badges.

### 5.3 Canonical Icon Registry (`src/constants/icons.ts`)

```tsx
import {
  Bell,
  Building2,
  Compass,
  FileCheck2,
  FilePlus2,
  FileText,
  Home,
  Megaphone,
  PhoneCall,
  QrCode,
  ShieldCheck,
  TriangleAlert,
  User,
  X,
} from 'lucide-react-native';

export const SambayanIcons = {
  // Floating Bottom Navigation Dock (6 Primary Tabs)
  navHome: Home,
  navServices: FileText,
  navExplore: Compass,
  navAnnouncements: Megaphone,
  navReports: TriangleAlert,
  navProfile: User,

  // Directory & Facility Markers
  directoryBuilding: Building2,

  // Bento Card Leading Badges
  requestDocument: FilePlus2,
  documentVerified: FileCheck2,
  civicAdvisory: Megaphone,
  reportHazard: TriangleAlert,
  emergencyHotline: PhoneCall,
  residentSeal: ShieldCheck,

  // Unlabeled Utility Controls
  notifications: Bell,
  qrPass: QrCode,
  close: X,
} as const;
```

---

## 6. Spacing, Airy Layout Rhythm & Flat Elevation

### 6.1 Airy Spacing Scale (`4px` Base Grid)
* `space.xs`: `4px` — Micro label-to-value pairing inside a single stat block
* `space.sm`: `8px` — Internal pill padding & tight inline metadata spacing
* `space.md`: `12px` — Minimum gap between adjacent buttons, filter pills, and bento grid columns
* `space.lg`: `16px` — Vertical gap between stacked cards in a feed & internal sub-card padding
* `space.xl`: `20px` — Standard bento card internal padding & minimum screen horizontal margin
* `space.xxl`: `24px` — Hero card / bottom sheet padding & vertical gap between major dashboard sections
* `space.xxxl`: `32px` — Header-to-canvas breathing gap, modal inner margins & scroll buffer (`120px–136px` bottom dock clearance)

### 6.2 Border Radii
* `radius.pill`: `9999px` — Filter chips, status badges, text-only buttons, floating nav dock
* `radius.input`: `16px` — Text inputs, select dropdowns, fee schedule rows
* `radius.cardSm`: `20px` — Secondary quick tiles, hotline cards, notification items
* `radius.cardLg`: `24px` — Standard bento cards, announcement cards, request/report items
* `radius.hero`: `28px` — Hero Digital Resident Pass card
* `radius.sheet`: `32px` — Modal cards and bottom sheets (`borderTopLeftRadius` / `borderTopRightRadius`)

### 6.3 Material Design 3 Matte Elevation (Zero Glow / Zero Accent Stripes)
* **Dark Mode:** Matte surface stepping (`#0B0D0F` → `#14171B` → `#1C2026`) with uniform `1px` perimeter borders (`#262B33` / `#2E343E`). Zero radial glows, zero neon shadows, zero background grid lines.
* **Light Mode:** Crisp `#FFFFFF` cards over `#F3F4F6` with uniform `1px` `#D1D5DB` borders and subtle ambient elevation (`shadowOpacity: 0.04, shadowRadius: 10`).
* **Card Integrity:** Never apply thick colored stripes (`borderLeftWidth > 1`) on any rounded card, alert banner, or toast.

---

## 7. Core Component Specifications

### 7.1 Action Buttons (Strict Text-Only Rule)
* **Rule:** Every labeled button renders clean, high-contrast label text centered inside a pill container (`borderRadius: 9999`, `minHeight: 44px`–`48px`, `paddingHorizontal: 20px`) with **zero icons and zero emojis** and at least `12px` gap from neighboring controls.
* **Examples:** `"Show QR Pass"`, `"New Request"`, `"Report Issue"`, `"Submit Document Request"`, `"Confirm Issue"`, `"Copy ID"`.

### 7.2 Digital Resident Pass (Hero Bento Card)
* **Container:** `radius.hero` (`28px`), `24px`–`28px` internal padding, solid matte `#14171B` fill with `1px` `#262B34` border (no radial glow).
* **Meaningful Badges Only:** Left-aligned `Verified` state badge (`accent.greenContainer`), right-aligned `Assembly • Sat 9AM` event trigger (`accent.civicContainer`).
* **Nested Pass Bar (`surface.level2`):** `16px` (`space.lg`) internal padding, `24px` (`space.xxl`) top margin from resident details, displaying validity status (`Active • Valid Thru 2027`) alongside a text-only `"Show QR Pass"` pill CTA (`accent.green`).

### 7.3 Dual-Tone Quick Services Bento Row
* **Grid Gutter:** `16px` (`space.lg`) open gap between left/right tiles and top/bottom rows.
* **Left Tile (Transactional — Green):** `Request Document` (`24px` padding) with `accent.greenContainer` `lucide-react-native` `FilePlus2` badge (`20px`, `strokeWidth: 1.75`) and generous vertical clearance before title/subtitle.
* **Right Tile (Informational — Warm Sand Gold):** `Civic Advisories` (`24px` padding) with `accent.civicContainer` `lucide-react-native` `Megaphone` badge (`20px`, `strokeWidth: 1.75`) and live notice count.

### 7.4 Avatars & Barangay Identity
* **Rule:** Never display blank silhouette placeholders. Official profiles use real resident/official photography or styled typographic monogram badges (`MS` for Mateo Santiago, `AR` for Hon. Antonio Reyes) paired with official Barangay San Isidro seal assets.

---

## 8. TypeScript Theme Token Definition (`src/constants/theme.ts`)

```ts
export type ThemeMode = 'dark' | 'light';

export const SambayanPalette = {
  dark: {
    surface: {
      canvas: '#0B0D0F',
      level1: '#14171B',
      level2: '#1C2026',
      level3: '#252B34',
      hero: '#14171B',
      dock: '#1B1F26',
    },
    border: {
      hairline: '#262B33',
      subtle: '#2E343E',
      hero: '#262B34',
    },
    ink: {
      primary: '#F9FAFB',
      secondary: '#9CA3AF',
      muted: '#6B7280',
    },
    green: {
      accent: '#4ADE80',
      onAccent: '#052410',
      container: '#112A1B',
      onContainer: '#4ADE80',
    },
    civic: {
      accent: '#F5CE62',
      onAccent: '#1F1600',
      container: '#2A2210',
      onContainer: '#F5CE62',
    },
    status: {
      readyBg: '#112A1B',
      readyInk: '#4ADE80',
      reviewBg: '#2B2110',
      reviewInk: '#FBBF24',
      urgentBg: '#2D1418',
      urgentInk: '#F87171',
    },
    scrim: {
      backdrop: 'rgba(11, 13, 15, 0.72)',
      topStrong: 'rgba(11, 13, 15, 0.94)',
      topSoft: 'rgba(11, 13, 15, 0.56)',
      bottomStrong: 'rgba(11, 13, 15, 0.92)',
      bottomSoft: 'rgba(11, 13, 15, 0.44)',
    },
  },
  light: {
    surface: {
      canvas: '#F3F4F6',
      level1: '#FFFFFF',
      level2: '#E5E7EB',
      level3: '#D1D5DB',
      hero: '#0D0F10',
      dock: '#0D0F10',
    },
    border: {
      hairline: '#D1D5DB',
      subtle: '#D1D5DB',
      hero: '#1F242B',
    },
    ink: {
      primary: '#0D0F10',
      secondary: '#4B5563',
      muted: '#6B7280',
    },
    green: {
      accent: '#146C34',
      onAccent: '#FFFFFF',
      container: '#DCFCE7',
      onContainer: '#0B3D1D',
    },
    civic: {
      accent: '#9A6700',
      onAccent: '#FFFFFF',
      container: '#FEF3C7',
      onContainer: '#451A03',
    },
    status: {
      readyBg: '#DCFCE7',
      readyInk: '#0B3D1D',
      reviewBg: '#FEF3C7',
      reviewInk: '#B45309',
      urgentBg: '#FEE2E2',
      urgentInk: '#B91C1C',
    },
    scrim: {
      backdrop: 'rgba(13, 15, 16, 0.55)',
      topStrong: 'rgba(243, 244, 246, 0.96)',
      topSoft: 'rgba(243, 244, 246, 0.62)',
      bottomStrong: 'rgba(243, 244, 246, 0.94)',
      bottomSoft: 'rgba(243, 244, 246, 0.45)',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  layout: {
    screenHorizontalPadding: 24,
    cardInternalPadding: 24,
    heroInternalPadding: 28,
    sectionVerticalGap: 28,
    cardStackGap: 20,
    controlMinGap: 12,
    bottomDockClearance: 136,
    minNegativeSpaceRatio: 0.32,
  },
  iconography: {
    library: 'lucide-react-native' as const,
    navSize: 22,
    navActiveStroke: 2.0,
    navInactiveStroke: 1.75,
    cardBadgeSize: 20,
    cardBadgeStroke: 1.75,
    compactRowSize: 18,
    compactRowStroke: 1.75,
  },
  radii: {
    pill: 9999,
    input: 16,
    cardSm: 20,
    cardLg: 24,
    hero: 28,
    sheet: 32,
  },
  typography: {
    displayWelcome: { fontSize: 40, lineHeight: 46, fontWeight: '800' as const, letterSpacing: -1.2 },
    displayHero: { fontSize: 24, lineHeight: 32, fontWeight: '700' as const, letterSpacing: -0.6 },
    titleScreen: { fontSize: 20, lineHeight: 28, fontWeight: '700' as const, letterSpacing: -0.4 },
    titleCard: { fontSize: 16, lineHeight: 24, fontWeight: '700' as const, letterSpacing: -0.3 },
    bodyLead: { fontSize: 17, lineHeight: 25, fontWeight: '500' as const, letterSpacing: -0.2 },
    bodyLarge: { fontSize: 15, lineHeight: 24, fontWeight: '500' as const, letterSpacing: -0.1 },
    bodyMedium: { fontSize: 13, lineHeight: 20, fontWeight: '400' as const, letterSpacing: 0 },
    labelLarge: { fontSize: 13, lineHeight: 18, fontWeight: '700' as const, letterSpacing: 0 },
    labelSmall: { fontSize: 11, lineHeight: 16, fontWeight: '700' as const, letterSpacing: 0.4 },
    numericCode: {
      fontSize: 12,
      lineHeight: 18,
      fontWeight: '600' as const,
      letterSpacing: 0.2,
      fontVariant: ['tabular-nums'] as const,
    },
  },
} as const;

export function getSambayanTheme(mode: ThemeMode = 'dark') {
  return {
    mode,
    colors: SambayanPalette[mode],
    spacing: SambayanPalette.spacing,
    layout: SambayanPalette.layout,
    iconography: SambayanPalette.iconography,
    radii: SambayanPalette.radii,
    typography: SambayanPalette.typography,
  };
}
```
