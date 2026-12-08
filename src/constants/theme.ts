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
    // Proposed token addition for the full-bleed Welcome screen display headline
    displayWelcome: {
      fontSize: 40,
      lineHeight: 46,
      fontWeight: '800' as const,
      letterSpacing: -1.2,
    },
    displayHero: {
      fontSize: 24,
      lineHeight: 32,
      fontWeight: '700' as const,
      letterSpacing: -0.6,
    },
    titleScreen: {
      fontSize: 20,
      lineHeight: 28,
      fontWeight: '700' as const,
      letterSpacing: -0.4,
    },
    titleCard: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: '700' as const,
      letterSpacing: -0.3,
    },
    bodyLead: {
      fontSize: 17,
      lineHeight: 25,
      fontWeight: '500' as const,
      letterSpacing: -0.2,
    },
    bodyLarge: {
      fontSize: 15,
      lineHeight: 24,
      fontWeight: '500' as const,
      letterSpacing: -0.1,
    },
    bodyMedium: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    labelLarge: {
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '700' as const,
      letterSpacing: 0,
    },
    labelSmall: {
      fontSize: 11,
      lineHeight: 16,
      fontWeight: '700' as const,
      letterSpacing: 0.4,
    },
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

export type SambayanTheme = ReturnType<typeof getSambayanTheme>;
