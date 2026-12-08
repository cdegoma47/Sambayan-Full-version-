import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

export interface DataPrivacyConsentProps {
  language: AppLanguage;
  accepted: boolean;
  error?: string;
  onToggle: (nextValue: boolean) => void;
}

export function DataPrivacyConsent({
  language,
  accepted,
  error,
  onToggle,
}: DataPrivacyConsentProps) {
  const theme = useTheme();
  const copy = authCopy[language].register.privacy;
  const SealIcon = SambayanIcons.residentSeal;
  const CheckIcon = SambayanIcons.check;

  const borderColor = error
    ? theme.colors.status.urgentInk
    : theme.colors.border.hairline;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.noticeCard,
          {
            backgroundColor: theme.colors.surface.level1,
            borderColor,
          },
        ]}>
        <View style={styles.noticeHeader}>
          <View
            style={[
              styles.iconBadge,
              {
                backgroundColor: theme.colors.surface.level2,
                borderColor: theme.colors.border.subtle,
              },
            ]}>
            <SealIcon
              size={theme.iconography.compactRowSize}
              strokeWidth={theme.iconography.compactRowStroke}
              color={theme.colors.civic.accent}
            />
          </View>
          <View style={styles.noticeTextGroup}>
            <Text style={[styles.noticeTitle, { color: theme.colors.ink.primary }]}>
              {copy.title}
            </Text>
            <Text style={[styles.noticeBody, { color: theme.colors.ink.secondary }]}>
              {copy.body}
            </Text>
          </View>
        </View>

        <View
          style={[styles.divider, { backgroundColor: theme.colors.border.hairline }]}
        />

        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={copy.consentA11y}
          accessibilityState={{ checked: accepted }}
          onPress={() => onToggle(!accepted)}
          style={({ pressed }) => [
            styles.consentRow,
            { opacity: pressed ? 0.8 : 1 },
          ]}>
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: accepted
                  ? theme.colors.green.accent
                  : theme.colors.surface.level2,
                borderColor: accepted
                  ? theme.colors.green.accent
                  : theme.colors.border.subtle,
              },
            ]}>
            {accepted ? (
              <CheckIcon
                size={14}
                strokeWidth={2.5}
                color={theme.colors.green.onAccent}
              />
            ) : null}
          </View>
          <Text style={[styles.consentText, { color: theme.colors.ink.primary }]}>
            {copy.consentLabel}
          </Text>
        </Pressable>
      </View>

      {error ? (
        <Text
          accessibilityRole="alert"
          style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SambayanPalette.spacing.sm,
  },
  noticeCard: {
    borderRadius: SambayanPalette.radii.cardSm,
    borderWidth: 1,
    padding: SambayanPalette.spacing.xl,
    gap: SambayanPalette.spacing.lg,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SambayanPalette.spacing.md,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeTextGroup: {
    flex: 1,
    gap: SambayanPalette.spacing.xs,
  },
  noticeTitle: {
    ...SambayanPalette.typography.labelLarge,
  },
  noticeBody: {
    ...SambayanPalette.typography.bodyMedium,
  },
  divider: {
    height: 1,
  },
  consentRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SambayanPalette.spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  consentText: {
    flex: 1,
    ...SambayanPalette.typography.bodyMedium,
  },
  errorText: {
    ...SambayanPalette.typography.bodyMedium,
  },
});
