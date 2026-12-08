import { StyleSheet, Text, View } from 'react-native';

import { SambayanPalette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export interface PlaceholderScreenProps {
  name: string;
}

export function PlaceholderScreen({ name }: PlaceholderScreenProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface.canvas }]}>
      <Text style={[styles.title, { color: theme.colors.ink.primary }]}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SambayanPalette.spacing.xxl,
  },
  title: {
    ...SambayanPalette.typography.titleScreen,
    textAlign: 'center',
  },
});
