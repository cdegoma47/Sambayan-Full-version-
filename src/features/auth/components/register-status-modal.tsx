import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { SambayanPalette } from '@/constants/theme';
import { StatusEmblem3D } from '@/features/auth/components/status-emblem-3d';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

export type RegistrationModalStatus = 'success' | 'error';

export interface RegisterStatusModalProps {
  status: RegistrationModalStatus | null;
  language: AppLanguage;
  onContinue: () => void;
  onRetry: () => void;
}

const CLOSE_DURATION_MS = 190;

const POPUP_SPRING = {
  damping: 22,
  stiffness: 270,
  mass: 0.85,
};

export function RegisterStatusModal({
  status,
  language,
  onContinue,
  onRetry,
}: RegisterStatusModalProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const copy = authCopy[language].register.statusModal;

  const [renderedStatus, setRenderedStatus] = useState<RegistrationModalStatus | null>(
    status
  );

  if (status !== null && status !== renderedStatus) {
    setRenderedStatus(status);
  }

  const isVisible = status !== null;

  const backdropOpacity = useSharedValue(0);
  const cardScale = useSharedValue(0.88);
  const cardTranslateY = useSharedValue(20);
  const cardOpacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      if (reducedMotion) {
        backdropOpacity.set(withTiming(1, { duration: 0 }));
        cardOpacity.set(withTiming(1, { duration: 0 }));
        cardScale.set(withTiming(1, { duration: 0 }));
        cardTranslateY.set(withTiming(0, { duration: 0 }));
        return;
      }

      backdropOpacity.set(
        withTiming(1, { duration: 220, easing: Easing.out(Easing.cubic) })
      );
      cardOpacity.set(
        withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) })
      );
      cardScale.set(withSpring(1, POPUP_SPRING));
      cardTranslateY.set(withSpring(0, POPUP_SPRING));
      return;
    }

    if (!renderedStatus) return;

    const closeDuration = reducedMotion ? 0 : CLOSE_DURATION_MS;
    backdropOpacity.set(
      withTiming(0, { duration: closeDuration, easing: Easing.in(Easing.cubic) })
    );
    cardOpacity.set(
      withTiming(0, { duration: closeDuration, easing: Easing.in(Easing.cubic) })
    );
    cardScale.set(
      withTiming(0.92, { duration: closeDuration, easing: Easing.in(Easing.cubic) })
    );
    cardTranslateY.set(
      withTiming(14, { duration: closeDuration, easing: Easing.in(Easing.cubic) })
    );

    const timer = setTimeout(() => {
      setRenderedStatus(null);
    }, closeDuration);

    return () => clearTimeout(timer);
  }, [
    backdropOpacity,
    cardOpacity,
    cardScale,
    cardTranslateY,
    isVisible,
    reducedMotion,
    renderedStatus,
  ]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }, { scale: cardScale.value }],
  }));

  if (!renderedStatus) {
    return null;
  }

  const isSuccess = renderedStatus === 'success';
  const handlePrimaryAction = isSuccess ? onContinue : onRetry;

  return (
    <Modal
      visible={renderedStatus !== null}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handlePrimaryAction}>
      <View style={styles.modalRoot}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.colors.scrim.backdrop },
            backdropStyle,
          ]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isSuccess ? copy.successActionA11y : copy.retryActionA11y
            }
            onPress={handlePrimaryAction}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <Animated.View
          accessibilityViewIsModal
          accessibilityLiveRegion="assertive"
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface.level1,
              borderColor: theme.colors.border.hairline,
            },
            cardStyle,
          ]}>
          <StatusEmblem3D status={renderedStatus} active={isVisible} />

          <View style={styles.textBlock}>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: theme.colors.ink.primary }]}>
              {isSuccess ? copy.successTitle : copy.errorTitle}
            </Text>
            <Text style={[styles.body, { color: theme.colors.ink.secondary }]}>
              {isSuccess ? copy.successBody : copy.errorBody}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isSuccess ? copy.successActionA11y : copy.retryActionA11y
            }
            onPress={handlePrimaryAction}
            style={({ pressed }) => [
              styles.primaryButton,
              {
                backgroundColor: isSuccess
                  ? theme.colors.green.accent
                  : theme.colors.civic.accent,
                opacity: pressed ? 0.88 : 1,
              },
            ]}>
            <Text
              style={[
                styles.primaryButtonLabel,
                {
                  color: isSuccess
                    ? theme.colors.green.onAccent
                    : theme.colors.civic.onAccent,
                },
              ]}>
              {isSuccess ? copy.successAction : copy.retryAction}
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SambayanPalette.layout.screenHorizontalPadding,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: SambayanPalette.radii.hero,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.layout.cardInternalPadding,
    paddingVertical: SambayanPalette.spacing.xxxl,
    alignItems: 'center',
    gap: SambayanPalette.spacing.xxl,
  },
  textBlock: {
    alignItems: 'center',
    gap: SambayanPalette.spacing.sm,
  },
  title: {
    ...SambayanPalette.typography.displayHero,
    textAlign: 'center',
  },
  body: {
    ...SambayanPalette.typography.bodyLarge,
    textAlign: 'center',
  },
  primaryButton: {
    width: '100%',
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
});
