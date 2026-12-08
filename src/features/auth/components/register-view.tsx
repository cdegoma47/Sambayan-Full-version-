import { useCallback, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  BackHandler,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import {
  RegisterForm,
  type RegisterSubmissionResult,
} from '@/features/auth/components/register-form';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

const ENTER_DURATION_MS = 280;
const EXIT_DURATION_MS = 240;

export interface RegisterViewProps {
  language: AppLanguage;
  onBack: () => void;
  onComplete: (result: RegisterSubmissionResult) => void;
}

export function RegisterView({
  language,
  onBack,
  onComplete,
}: RegisterViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const copy = authCopy[language].register;
  const BackIcon = SambayanIcons.back;

  const isExitingRef = useRef(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const translateX = useSharedValue(reducedMotion ? 0 : windowWidth);

  const handleAnimatedBack = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    if (reducedMotion) {
      onBack();
      return;
    }

    translateX.set(
      withTiming(windowWidth, {
        duration: EXIT_DURATION_MS,
        easing: Easing.in(Easing.cubic),
      })
    );
    exitTimerRef.current = setTimeout(onBack, EXIT_DURATION_MS);
  }, [onBack, reducedMotion, translateX, windowWidth]);

  useEffect(() => {
    if (!reducedMotion) {
      translateX.set(
        withTiming(0, {
          duration: ENTER_DURATION_MS,
          easing: Easing.out(Easing.cubic),
        })
      );
    }

    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [reducedMotion, translateX]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      handleAnimatedBack();
      return true;
    });

    return () => subscription.remove();
  }, [handleAnimatedBack]);

  const slideAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.root,
        { backgroundColor: theme.colors.surface.canvas },
        slideAnimatedStyle,
      ]}>
      <SafeAreaView edges={['top']} style={styles.root}>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
        <KeyboardAvoidingView behavior="height" style={styles.root}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.scrollContent,
              {
                paddingTop: SambayanPalette.spacing.lg,
                paddingBottom:
                  Math.max(insets.bottom, SambayanPalette.spacing.xxl) +
                  SambayanPalette.spacing.xl,
              },
            ]}>
            <View style={styles.headerBlock}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={copy.backA11y}
                hitSlop={theme.spacing.sm}
                onPress={handleAnimatedBack}
                style={({ pressed }) => [
                  styles.backButton,
                  {
                    backgroundColor: pressed
                      ? theme.colors.surface.level3
                      : theme.colors.surface.level2,
                    borderColor: theme.colors.border.subtle,
                  },
                ]}>
                <BackIcon
                  size={theme.iconography.cardBadgeSize}
                  strokeWidth={theme.iconography.cardBadgeStroke}
                  color={theme.colors.ink.primary}
                />
              </Pressable>

              <View style={styles.titleBlock}>
                <Text
                  accessibilityRole="header"
                  style={[styles.title, { color: theme.colors.ink.primary }]}>
                  {copy.title}
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.ink.secondary }]}>
                  {copy.subtitle}
                </Text>
              </View>
            </View>

            <RegisterForm language={language} onSubmit={onComplete} />

            <View style={styles.footerRow}>
              <Text style={[styles.footerPrompt, { color: theme.colors.ink.secondary }]}>
                {copy.signInPrompt}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={copy.signInA11y}
                hitSlop={theme.spacing.sm}
                onPress={handleAnimatedBack}
                style={({ pressed }) => [
                  styles.signInButton,
                  { opacity: pressed ? 0.72 : 1 },
                ]}>
                <Text style={[styles.signInLabel, { color: theme.colors.civic.accent }]}>
                  {copy.signInAction}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SambayanPalette.layout.screenHorizontalPadding,
    gap: SambayanPalette.spacing.xxxl,
  },
  headerBlock: {
    gap: SambayanPalette.spacing.xxl,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    gap: SambayanPalette.spacing.sm,
  },
  title: {
    ...SambayanPalette.typography.displayHero,
  },
  subtitle: {
    ...SambayanPalette.typography.bodyLarge,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SambayanPalette.spacing.xs,
  },
  footerPrompt: {
    ...SambayanPalette.typography.bodyMedium,
  },
  signInButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SambayanPalette.spacing.xs,
  },
  signInLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
});
