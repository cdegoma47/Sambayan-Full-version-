import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export interface BarangayAccordionProps {
  label: string;
  placeholder: string;
  emptyChoiceLabel: string;
  toggleA11yLabel: string;
  selectedValue: string;
}

export function BarangayAccordion({
  label,
  placeholder,
  emptyChoiceLabel,
  toggleA11yLabel,
  selectedValue,
}: BarangayAccordionProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);

  const rotation = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const ChevronIcon = SambayanIcons.chevronDown;

  const handleToggle = () => {
    const nextExpanded = !isExpanded;
    setIsExpanded(nextExpanded);

    const duration = reducedMotion ? 0 : 220;
    rotation.set(
      withTiming(nextExpanded ? 180 : 0, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    );
    contentOpacity.set(
      withTiming(nextExpanded ? 1 : 0, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    );
  };

  const chevronAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  return (
    <View style={styles.fieldGroup}>
      <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
        {label}
      </Text>

      <View
        style={[
          styles.accordionBox,
          {
            backgroundColor: theme.colors.surface.level2,
            borderColor: theme.colors.border.subtle,
          },
        ]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={toggleA11yLabel}
          accessibilityState={{ expanded: isExpanded }}
          onPress={handleToggle}
          style={styles.triggerRow}>
          <Text
            style={[
              styles.triggerText,
              {
                color: selectedValue
                  ? theme.colors.ink.primary
                  : theme.colors.ink.muted,
              },
            ]}>
            {selectedValue || placeholder}
          </Text>
          <Animated.View style={chevronAnimatedStyle}>
            <ChevronIcon
              size={theme.iconography.compactRowSize}
              strokeWidth={theme.iconography.compactRowStroke}
              color={theme.colors.ink.secondary}
            />
          </Animated.View>
        </Pressable>

        {isExpanded ? (
          <Animated.View
            style={[
              styles.panel,
              { borderTopColor: theme.colors.border.hairline },
              contentAnimatedStyle,
            ]}>
            <View style={styles.emptyChoiceRow}>
              <Text style={[styles.emptyChoiceText, { color: theme.colors.ink.muted }]}>
                {emptyChoiceLabel}
              </Text>
            </View>
          </Animated.View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    gap: SambayanPalette.spacing.sm,
  },
  fieldLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  accordionBox: {
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    overflow: 'hidden',
  },
  triggerRow: {
    minHeight: 52,
    paddingHorizontal: SambayanPalette.spacing.lg,
    paddingVertical: SambayanPalette.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SambayanPalette.spacing.md,
  },
  triggerText: {
    flex: 1,
    ...SambayanPalette.typography.bodyLarge,
  },
  panel: {
    borderTopWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.lg,
    paddingVertical: SambayanPalette.spacing.lg,
  },
  emptyChoiceRow: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyChoiceText: {
    ...SambayanPalette.typography.bodyMedium,
  },
});
