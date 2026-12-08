import { useEffect, useState } from 'react';
import { router } from 'expo-router';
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
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { LoginForm, type LoginCredentials } from '@/features/auth/components/login-form';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

const CLOSE_DURATION_MS = 240;
const DISMISS_DISTANCE = 100;
const DISMISS_VELOCITY = 750;

const SHEET_SPRING_CONFIG = {
  damping: 26,
  stiffness: 240,
  mass: 0.9,
};

export interface LoginSheetProps {
  visible: boolean;
  language: AppLanguage;
  onClose: () => void;
  onSubmit: (credentials: LoginCredentials) => void;
  onGoogleSignIn: () => void;
  onCreateAccount: () => void;
}

export function LoginSheet({
  visible,
  language,
  onClose,
  onSubmit,
  onGoogleSignIn,
  onCreateAccount,
}: LoginSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const reducedMotion = useReducedMotion();

  const [isMounted, setIsMounted] = useState(visible);
  const translateY = useSharedValue(windowHeight);
  const backdropOpacity = useSharedValue(0);

  if (visible && !isMounted) {
    setIsMounted(true);
  }

  const copy = authCopy[language].login;
  const CloseIcon = SambayanIcons.close;

  // Handle Android hardware back when this sheet is active on the top screen
  useEffect(() => {
    if (!visible) return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (router.canGoBack()) {
        return false;
      }
      onClose();
      return true;
    });

    return () => subscription.remove();
  }, [onClose, visible]);

  useEffect(() => {
    if (visible) {
      translateY.set(
        reducedMotion
          ? withTiming(0, { duration: 0 })
          : withSpring(0, SHEET_SPRING_CONFIG)
      );
      backdropOpacity.set(
        withTiming(1, {
          duration: reducedMotion ? 0 : 220,
          easing: Easing.out(Easing.cubic),
        })
      );
      return;
    }

    if (!isMounted) return;

    const closeDuration = reducedMotion ? 0 : CLOSE_DURATION_MS;
    translateY.set(
      withTiming(windowHeight, {
        duration: closeDuration,
        easing: Easing.in(Easing.cubic),
      })
    );
    backdropOpacity.set(
      withTiming(0, {
        duration: closeDuration,
        easing: Easing.in(Easing.cubic),
      })
    );

    const timer = setTimeout(() => {
      setIsMounted(false);
    }, closeDuration);

    return () => clearTimeout(timer);
  }, [backdropOpacity, isMounted, reducedMotion, translateY, visible, windowHeight]);

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.set(event.translationY);
      }
    })
    .onEnd((event) => {
      if (
        event.translationY > DISMISS_DISTANCE ||
        event.velocityY > DISMISS_VELOCITY
      ) {
        onClose();
        return;
      }

      translateY.set(
        reducedMotion
          ? withTiming(0, { duration: 0 })
          : withSpring(0, SHEET_SPRING_CONFIG)
      );
    });

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!isMounted) {
    return null;
  }

  return (
    <View style={[StyleSheet.absoluteFill, styles.overlayRoot]} pointerEvents="box-none">
      <KeyboardAvoidingView behavior="height" style={styles.modalRoot}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.colors.scrim.backdrop },
            backdropAnimatedStyle,
          ]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.closeA11y}
            onPress={onClose}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.sheet,
            {
              backgroundColor: theme.colors.surface.level1,
              borderColor: theme.colors.border.hairline,
              paddingBottom:
                Math.max(insets.bottom, theme.spacing.xxl) + theme.spacing.sm,
            },
            sheetAnimatedStyle,
          ]}>
          <GestureDetector gesture={panGesture}>
            <View style={styles.dragHeader}>
              <View
                style={[
                  styles.dragHandle,
                  { backgroundColor: theme.colors.surface.level3 },
                ]}
              />

              <View style={styles.headerRow}>
                <View style={styles.headerTextGroup}>
                  <Text style={[styles.title, { color: theme.colors.ink.primary }]}>
                    {copy.title}
                  </Text>
                  <Text style={[styles.subtitle, { color: theme.colors.ink.secondary }]}>
                    {copy.subtitle}
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={copy.closeA11y}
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
            </View>
          </GestureDetector>

          <ScrollView
            bounces={false}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <LoginForm
              language={language}
              onSubmit={onSubmit}
              onGoogleSignIn={onGoogleSignIn}
              onCreateAccount={onCreateAccount}
            />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlayRoot: {
    zIndex: 20,
    elevation: 20,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: SambayanPalette.radii.sheet,
    borderTopRightRadius: SambayanPalette.radii.sheet,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingHorizontal: SambayanPalette.layout.cardInternalPadding,
    paddingTop: SambayanPalette.spacing.md,
  },
  dragHeader: {
    gap: SambayanPalette.spacing.lg,
    paddingBottom: SambayanPalette.spacing.xl,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: SambayanPalette.radii.pill,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SambayanPalette.spacing.md,
  },
  headerTextGroup: {
    flex: 1,
    gap: SambayanPalette.spacing.xs,
  },
  title: {
    ...SambayanPalette.typography.displayHero,
  },
  subtitle: {
    ...SambayanPalette.typography.bodyMedium,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: SambayanPalette.spacing.sm,
  },
});
