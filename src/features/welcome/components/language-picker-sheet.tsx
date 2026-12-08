import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { LANGUAGE_OPTIONS, welcomeCopy } from '@/features/welcome/copy';
import type { AnchorRect, AppLanguage } from '@/features/welcome/types';
import { useTheme } from '@/hooks/use-theme';

const OPEN_DURATION_MS = 340;
const CLOSE_DURATION_MS = 220;

export interface LanguagePickerSheetProps {
  visible: boolean;
  selectedLanguage: AppLanguage;
  anchorRect: AnchorRect | null;
  onSelectLanguage: (language: AppLanguage) => void;
  onClose: () => void;
}

export function LanguagePickerSheet({
  visible,
  selectedLanguage,
  anchorRect,
  onSelectLanguage,
  onClose,
}: LanguagePickerSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const reducedMotion = useReducedMotion();

  const [isMounted, setIsMounted] = useState(visible);
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });
  const progress = useSharedValue(0);

  if (visible && !isMounted) {
    setIsMounted(true);
  }

  const copy = welcomeCopy[selectedLanguage];
  const CloseIcon = SambayanIcons.close;
  const bottomOffset =
    Math.max(insets.bottom, theme.spacing.xxl) + theme.spacing.md;

  useEffect(() => {
    if (visible) {
      progress.set(
        reducedMotion
          ? withTiming(1, { duration: 0 })
          : withTiming(1, {
              duration: OPEN_DURATION_MS,
              easing: Easing.out(Easing.cubic),
            })
      );
      return;
    }

    if (!isMounted) return;

    const closeDuration = reducedMotion ? 0 : CLOSE_DURATION_MS;
    progress.set(
      withTiming(0, {
        duration: closeDuration,
        easing: Easing.in(Easing.cubic),
      })
    );

    const timer = setTimeout(() => {
      setIsMounted(false);
    }, closeDuration);

    return () => clearTimeout(timer);
  }, [isMounted, progress, reducedMotion, visible]);

  const cardWidth =
    cardSize.width > 0
      ? cardSize.width
      : windowWidth - SambayanPalette.layout.screenHorizontalPadding * 2;
  const cardHeight = cardSize.height > 0 ? cardSize.height : 220;

  const cardCenterX = windowWidth / 2;
  const cardCenterY = windowHeight - bottomOffset - cardHeight / 2;

  const originDeltaX = anchorRect
    ? anchorRect.x + anchorRect.width / 2 - cardCenterX
    : cardWidth / 2 - 26;
  const originDeltaY = anchorRect
    ? anchorRect.y + anchorRect.height / 2 - cardCenterY
    : cardHeight / 2 - 26;

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.25, 1], [0, 1, 1]),
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [originDeltaX, 0]) },
      { translateY: interpolate(progress.value, [0, 1], [originDeltaY, 0]) },
      { scale: interpolate(progress.value, [0, 1], [0.16, 1]) },
    ],
  }));

  const handleCardLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width !== cardSize.width || height !== cardSize.height) {
      setCardSize({ width, height });
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <Modal
      visible={isMounted}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={[styles.modalRoot, { paddingBottom: bottomOffset }]}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.colors.scrim.backdrop },
            backdropAnimatedStyle,
          ]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.closeSheetA11y}
            onPress={onClose}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <Animated.View
          accessibilityViewIsModal
          onLayout={handleCardLayout}
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface.level1,
              borderColor: theme.colors.border.hairline,
            },
            cardAnimatedStyle,
          ]}>
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: theme.colors.ink.primary }]}>
              {copy.sheetTitle}
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.closeSheetA11y}
              hitSlop={theme.spacing.sm}
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeButton,
                {
                  backgroundColor: pressed
                    ? theme.colors.surface.level3
                    : theme.colors.surface.level2,
                  borderColor: theme.colors.border.subtle,
                },
              ]}>
              <CloseIcon
                size={theme.iconography.cardBadgeSize}
                strokeWidth={theme.iconography.cardBadgeStroke}
                color={theme.colors.ink.primary}
              />
            </Pressable>
          </View>

          <View style={styles.optionList}>
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = option.code === selectedLanguage;

              return (
                <Pressable
                  key={option.code}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected, checked: isSelected }}
                  accessibilityLabel={
                    option.secondaryLabel
                      ? `${option.label} ${option.secondaryLabel}`
                      : option.label
                  }
                  onPress={() => {
                    onSelectLanguage(option.code);
                    onClose();
                  }}
                  style={({ pressed }) => [
                    styles.optionButton,
                    {
                      backgroundColor: isSelected
                        ? theme.colors.green.accent
                        : pressed
                          ? theme.colors.surface.level3
                          : theme.colors.surface.level2,
                      borderColor: isSelected
                        ? theme.colors.green.accent
                        : theme.colors.border.subtle,
                      opacity: isSelected && pressed ? 0.9 : 1,
                    },
                  ]}>
                  <View style={styles.optionLabelRow}>
                    <Text
                      style={[
                        styles.optionLabel,
                        {
                          color: isSelected
                            ? theme.colors.green.onAccent
                            : theme.colors.ink.primary,
                        },
                      ]}>
                      {option.label}
                    </Text>

                    {option.secondaryLabel ? (
                      <Text
                        style={[
                          styles.optionSecondary,
                          {
                            color: isSelected
                              ? theme.colors.green.onAccent
                              : theme.colors.ink.secondary,
                          },
                        ]}>
                        {option.secondaryLabel}
                      </Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: SambayanPalette.layout.screenHorizontalPadding,
  },
  card: {
    borderRadius: SambayanPalette.radii.hero,
    borderWidth: 1,
    padding: SambayanPalette.layout.cardInternalPadding,
    gap: SambayanPalette.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SambayanPalette.spacing.md,
  },
  title: {
    ...SambayanPalette.typography.titleScreen,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionList: {
    gap: SambayanPalette.layout.controlMinGap,
  },
  optionButton: {
    minHeight: 52,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.xl,
    paddingVertical: SambayanPalette.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: SambayanPalette.spacing.sm,
  },
  optionLabel: {
    ...SambayanPalette.typography.titleCard,
  },
  optionSecondary: {
    ...SambayanPalette.typography.bodyMedium,
    opacity: 0.78,
  },
});
