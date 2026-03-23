/**
 * Design tokens for the Bite food delivery app.
 * Single source of truth for colors, spacing, and typography.
 */

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ColorScheme = keyof typeof Colors;
export type ThemeColor = keyof typeof Colors.light;

// Brand colors — used across all screens
export const Brand = {
  primary: '#1a1a2e',    // Dark navy — headers, tab bar, CTAs
  accent: '#e94560',     // Red — active state, badges, highlights
  gold: '#FFE66D',       // Yellow — price, rewards
  success: '#34c759',    // Green — delivery, savings
  info: '#0a84ff',       // Blue — secondary actions
} as const;

// Consistent spacing scale
export const Spacing = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 64,
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
} as const;

export const MAX_CONTENT_WIDTH = 800;
