import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, type ColorScheme } from '@/constants/theme';

/** Returns the current theme color map (light or dark). */
export function useTheme() {
  const scheme = useColorScheme();
  const resolved: ColorScheme = scheme === 'unspecified' ? 'light' : scheme ?? 'light';
  return Colors[resolved];
}
