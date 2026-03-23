import { Text, type TextProps } from 'react-native';

import { type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TextVariant =
  | 'body'        // 16 / regular
  | 'bodyBold'    // 16 / bold
  | 'label'       // 14 / medium
  | 'labelBold'   // 14 / bold
  | 'caption'     // 12 / regular
  | 'title'       // 28 / heavy
  | 'heading'     // 20 / bold
  | 'display';    // 40 / heavy

export type ThemedTextProps = TextProps & {
  variant?: TextVariant;
  color?: ThemeColor;
};

const VARIANT_STYLES: Record<TextVariant, object> = {
  display:   { fontSize: 40, fontWeight: '900' as const, lineHeight: 46 },
  title:     { fontSize: 28, fontWeight: '800' as const, lineHeight: 34 },
  heading:   { fontSize: 20, fontWeight: '700' as const, lineHeight: 26 },
  body:      { fontSize: 16, fontWeight: '500' as const, lineHeight: 24 },
  bodyBold:  { fontSize: 16, fontWeight: '700' as const, lineHeight: 24 },
  label:     { fontSize: 14, fontWeight: '500' as const, lineHeight: 20 },
  labelBold: { fontSize: 14, fontWeight: '700' as const, lineHeight: 20 },
  caption:   { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
};

export function ThemedText({
  style,
  variant = 'body',
  color = 'text',
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();
  return (
    <Text
      style={[{ color: theme[color] }, VARIANT_STYLES[variant], style]}
      {...rest}
    />
  );
}
