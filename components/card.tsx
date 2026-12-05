import { StyleSheet, TouchableOpacity } from 'react-native';
import { AppText } from './app_text';
import { useTheme } from '@/theme';

type CardProps = {
  onPress?: () => void;
  children?: React.ReactNode;
  hasShadow?: boolean;
}

export function Card({ onPress, children, hasShadow = true }: CardProps) {

  const { colors, spacing, radius, shadow } = useTheme()

  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.lg }, hasShadow && { boxShadow: shadow.card }]}>
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
  }
});
