import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { commonCopy } from '@/constants/copy/common';
import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { LanguagePickerSheet } from '@/features/welcome/components/language-picker-sheet';
import { getLanguageLabel, welcomeCopy } from '@/features/welcome/copy';
import type { AnchorRect, AppLanguage } from '@/features/welcome/types';
import { useTheme } from '@/hooks/use-theme';

const welcomeIllustration = require('@/assets/illustrations/welcome-residents.jpg');

const LANGUAGE_START_DELAY_MS = 260;
const LANGUAGE_OUT_MS = 220;
const LANGUAGE_IN_MS = 320;

export interface WelcomeViewProps {
  language: AppLanguage;
  onChangeLanguage: (language: AppLanguage) => void;
  onContinue: () => void;
}

export function WelcomeView({
  language,
  onChangeLanguage,
  onContinue,
}: WelcomeViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const languageButtonRef = useRef<ComponentRef<typeof View>>(null);

  const [displayedLanguage, setDisplayedLanguage] = useState<AppLanguage>(language);
  const [isLanguageSheetOpen, setIsLanguageSheetOpen] = useState(false);
  const [languageAnchor, setLanguageAnchor] = useState<AnchorRect | null>(null);

  const textOpacity = useSharedValue(1);
  const textTranslateY = useSharedValue(0);

  useEffect(() => {
    if (language === displayedLanguage) return;

    if (reducedMotion) {
      const immediateTimer = setTimeout(() => {
        setDisplayedLanguage(language);
      }, 0);
      return () => clearTimeout(immediateTimer);
    }

    let swapTimer: ReturnType<typeof setTimeout> | null = null;

    const startTimer = setTimeout(() => {
      textOpacity.set(
        withTiming(0, {
          duration: LANGUAGE_OUT_MS,
          easing: Easing.in(Easing.cubic),
        })
      );
      textTranslateY.set(
        withTiming(-8, {
          duration: LANGUAGE_OUT_MS,
          easing: Easing.in(Easing.cubic),
        })
      );

      swapTimer = setTimeout(() => {
        setDisplayedLanguage(language);
        textTranslateY.set(10);
        textOpacity.set(
          withTiming(1, {
            duration: LANGUAGE_IN_MS,
            easing: Easing.out(Easing.cubic),
          })
        );
        textTranslateY.set(
          withTiming(0, {
            duration: LANGUAGE_IN_MS,
            easing: Easing.out(Easing.cubic),
          })
        );
      }, LANGUAGE_OUT_MS);
    }, LANGUAGE_START_DELAY_MS);

    return () => {
      clearTimeout(startTimer);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [displayedLanguage, language, reducedMotion, textOpacity, textTranslateY]);

  const animatedCopyStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const animatedButtonLabelStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  const handleOpenLanguageSheet = () => {
    if (languageButtonRef.current) {
      languageButtonRef.current.measureInWindow((x, y, width, height) => {
        setLanguageAnchor({ x, y, width, height });
        setIsLanguageSheetOpen(true);
      });
      return;
    }

    setIsLanguageSheetOpen(true);
  };

  const copy = welcomeCopy[displayedLanguage];
  const englishCopy = welcomeCopy.en;
  const currentLanguageLabel = getLanguageLabel(language);
  // Dark ink keeps AAA readability over the bright sky-blue upper illustration
  const skyInk = SambayanPalette.light.ink.primary;
  const appLabelInk = SambayanPalette.light.green.accent;
  const LanguageIcon = SambayanIcons.language;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.surface.canvas }]}>
      <StatusBar style="dark" />

      <Image
        source={welcomeIllustration}
        contentFit="cover"
        contentPosition="center"
        accessible
        accessibilityLabel={copy.illustrationA11y}
        style={StyleSheet.absoluteFill}
      />

      <View
        style={[
          styles.content,
          {
            paddingTop:
              Math.max(insets.top, SambayanPalette.spacing.xxl) + SambayanPalette.spacing.xl,
            paddingBottom:
              Math.max(insets.bottom, SambayanPalette.spacing.xxl) + SambayanPalette.spacing.md,
          },
        ]}>
        <View style={styles.headerBlock}>
          <Text
            accessibilityRole="text"
            style={[styles.appLabel, { color: appLabelInk }]}>
            {commonCopy.appName}
          </Text>

          <View style={styles.lockedCopyFrame}>
            {/* Invisible English sizer locks the exact width and height across languages */}
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={styles.englishSizer}>
              <View style={styles.headlineGroup}>
                <View style={styles.headlineRow}>
                  <Text style={styles.headline}>{englishCopy.headlineLead}</Text>
                  <View style={styles.headlineHighlightPill}>
                    <Text style={styles.headline}>{englishCopy.headlineHighlight}</Text>
                  </View>
                </View>
                <Text style={styles.headline}>{englishCopy.headlineTail}</Text>
              </View>
              <Text style={styles.subheadline}>{englishCopy.subheadline}</Text>
            </View>

            <Animated.View style={[styles.activeCopyOverlay, animatedCopyStyle]}>
              <View
                accessible
                accessibilityRole="header"
                accessibilityLabel={copy.headlineA11y}
                style={styles.headlineGroup}>
                <View style={styles.headlineRow}>
                  <Text style={[styles.headline, { color: skyInk }]}>
                    {copy.headlineLead}
                  </Text>
                  <View
                    style={[
                      styles.headlineHighlightPill,
                      {
                        backgroundColor: theme.colors.civic.accent,
                        borderColor: theme.colors.civic.onAccent,
                      },
                    ]}>
                    <Text style={[styles.headline, { color: theme.colors.civic.onAccent }]}>
                      {copy.headlineHighlight}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.headline, { color: skyInk }]}>
                  {copy.headlineTail}
                </Text>
              </View>

              <Text style={[styles.subheadline, { color: skyInk }]}>
                {copy.subheadline}
              </Text>
            </Animated.View>
          </View>
        </View>

        <View style={styles.artworkSpacer} pointerEvents="none" />

        <View style={styles.actionsRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.continueA11y}
            onPress={onContinue}
            style={({ pressed }) => [
              styles.primaryButton,
              {
                backgroundColor: theme.colors.green.accent,
                opacity: pressed ? 0.88 : 1,
              },
            ]}>
            <Animated.Text
              style={[
                styles.primaryButtonLabel,
                { color: theme.colors.green.onAccent },
                animatedButtonLabelStyle,
              ]}>
              {copy.continueButton}
            </Animated.Text>
          </Pressable>

          <View ref={languageButtonRef} collapsable={false}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.languageButtonA11y(currentLanguageLabel)}
              hitSlop={theme.spacing.xs}
              onPress={handleOpenLanguageSheet}
              style={({ pressed }) => [
                styles.languageIconButton,
                {
                  backgroundColor: pressed
                    ? theme.colors.surface.level3
                    : theme.colors.surface.dock,
                  borderColor: theme.colors.border.subtle,
                },
              ]}>
              <LanguageIcon
                size={theme.iconography.cardBadgeSize}
                strokeWidth={theme.iconography.cardBadgeStroke}
                color={theme.colors.ink.primary}
              />
            </Pressable>
          </View>
        </View>
      </View>

      <LanguagePickerSheet
        visible={isLanguageSheetOpen}
        selectedLanguage={language}
        anchorRect={languageAnchor}
        onSelectLanguage={onChangeLanguage}
        onClose={() => setIsLanguageSheetOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: SambayanPalette.layout.screenHorizontalPadding,
    justifyContent: 'space-between',
  },
  headerBlock: {
    gap: SambayanPalette.spacing.sm,
  },
  appLabel: {
    ...SambayanPalette.typography.titleCard,
  },
  lockedCopyFrame: {
    position: 'relative',
    width: '100%',
  },
  englishSizer: {
    opacity: 0,
    gap: SambayanPalette.spacing.md,
  },
  activeCopyOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    gap: SambayanPalette.spacing.md,
  },
  headlineGroup: {
    gap: SambayanPalette.spacing.xs,
  },
  headlineRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: SambayanPalette.spacing.sm,
    rowGap: SambayanPalette.spacing.xs,
  },
  headlineHighlightPill: {
    borderRadius: SambayanPalette.spacing.md,
    borderBottomWidth: 3,
    paddingHorizontal: SambayanPalette.spacing.md,
    paddingBottom: 2,
    transform: [{ rotate: '-1.5deg' }],
  },
  headline: {
    ...SambayanPalette.typography.displayWelcome,
  },
  subheadline: {
    ...SambayanPalette.typography.bodyLead,
    maxWidth: '94%',
  },
  artworkSpacer: {
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SambayanPalette.layout.controlMinGap,
  },
  primaryButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: SambayanPalette.radii.pill,
    paddingHorizontal: SambayanPalette.spacing.xl,
    paddingVertical: SambayanPalette.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  languageIconButton: {
    width: 52,
    height: 52,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
