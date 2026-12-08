import { useState } from 'react';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

export interface IdUploadCardProps {
  language: AppLanguage;
  photoUri: string;
  error?: string;
  onChangePhoto: (uri: string) => void;
}

export function IdUploadCard({
  language,
  photoUri,
  error,
  onChangePhoto,
}: IdUploadCardProps) {
  const theme = useTheme();
  const copy = authCopy[language].register.idUpload;
  const [isLaunchingCamera, setIsLaunchingCamera] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);

  const CameraIcon = SambayanIcons.idCamera;
  const VerifiedIcon = SambayanIcons.documentVerified;
  const hasPhoto = photoUri.length > 0;

  // Strictly camera-only capture — gallery/library import is intentionally not offered
  const handleTakePhoto = async () => {
    if (isLaunchingCamera) return;
    setCaptureError(null);
    setIsLaunchingCamera(true);

    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setCaptureError(copy.permissionDenied);
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        cameraType: ImagePicker.CameraType.back,
        allowsEditing: true,
        aspect: [16, 10],
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        onChangePhoto(result.assets[0].uri);
      }
    } catch {
      setCaptureError(copy.captureFailed);
    } finally {
      setIsLaunchingCamera(false);
    }
  };

  const borderColor = error || captureError
    ? theme.colors.status.urgentInk
    : theme.colors.border.hairline;

  const activeError = captureError ?? error;

  return (
    <View style={styles.fieldGroup}>
      <Text style={[styles.sectionLabel, { color: theme.colors.ink.primary }]}>
        {copy.sectionLabel}
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface.level1,
            borderColor,
          },
        ]}>
        {/* Group 1: Leading circular icon badge + title/status */}
        <View style={styles.headerRow}>
          <View
            style={[
              styles.iconBadge,
              {
                backgroundColor: theme.colors.surface.level2,
                borderColor: theme.colors.border.subtle,
              },
            ]}>
            {hasPhoto ? (
              <VerifiedIcon
                size={theme.iconography.cardBadgeSize}
                strokeWidth={theme.iconography.cardBadgeStroke}
                color={theme.colors.green.accent}
              />
            ) : (
              <CameraIcon
                size={theme.iconography.cardBadgeSize}
                strokeWidth={theme.iconography.cardBadgeStroke}
                color={theme.colors.civic.accent}
              />
            )}
          </View>

          <View style={styles.headerTextGroup}>
            <Text style={[styles.cardTitle, { color: theme.colors.ink.primary }]}>
              {hasPhoto ? copy.capturedTitle : copy.emptyTitle}
            </Text>
            <Text style={[styles.cardSubtitle, { color: theme.colors.ink.secondary }]}>
              {hasPhoto ? copy.capturedSubtitle : copy.emptySubtitle}
            </Text>
          </View>
        </View>

        {/* Group 2: Live preview when photo is captured */}
        {hasPhoto ? (
          <View
            style={[
              styles.previewFrame,
              {
                backgroundColor: theme.colors.surface.level2,
                borderColor: theme.colors.border.subtle,
              },
            ]}>
            <Image
              source={{ uri: photoUri }}
              contentFit="cover"
              accessible
              accessibilityLabel={copy.previewA11y}
              style={styles.previewImage}
            />
          </View>
        ) : null}

        {/* Group 3: Solid high-contrast text-only action buttons */}
        {hasPhoto ? (
          <View style={styles.capturedActionsRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.retakeA11y}
              disabled={isLaunchingCamera}
              onPress={handleTakePhoto}
              style={({ pressed }) => [
                styles.actionButton,
                styles.flexButton,
                {
                  backgroundColor: theme.colors.civic.accent,
                  opacity: pressed || isLaunchingCamera ? 0.85 : 1,
                },
              ]}>
              <Text style={[styles.actionButtonLabel, { color: theme.colors.civic.onAccent }]}>
                {isLaunchingCamera ? copy.capturingButton : copy.retakeButton}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.removeA11y}
              disabled={isLaunchingCamera}
              onPress={() => {
                setCaptureError(null);
                onChangePhoto('');
              }}
              style={({ pressed }) => [
                styles.actionButton,
                {
                  backgroundColor: theme.colors.status.urgentInk,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}>
              <Text
                style={[
                  styles.actionButtonLabel,
                  {
                    color:
                      theme.mode === 'dark'
                        ? theme.colors.status.urgentBg
                        : theme.colors.surface.level1,
                  },
                ]}>
                {copy.removeButton}
              </Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={copy.captureA11y}
            disabled={isLaunchingCamera}
            onPress={handleTakePhoto}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: theme.colors.green.accent,
                opacity: pressed || isLaunchingCamera ? 0.85 : 1,
              },
            ]}>
            <Text
              style={[
                styles.actionButtonLabel,
                { color: theme.colors.green.onAccent },
              ]}>
              {isLaunchingCamera ? copy.capturingButton : copy.captureButton}
            </Text>
          </Pressable>
        )}
      </View>

      {activeError ? (
        <Text
          accessibilityRole="alert"
          style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
          {activeError}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    gap: SambayanPalette.spacing.sm,
  },
  sectionLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  card: {
    borderRadius: SambayanPalette.radii.cardLg,
    borderWidth: 1,
    padding: SambayanPalette.spacing.xl,
    gap: SambayanPalette.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SambayanPalette.spacing.md,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextGroup: {
    flex: 1,
    gap: SambayanPalette.spacing.xs,
  },
  cardTitle: {
    ...SambayanPalette.typography.titleCard,
  },
  cardSubtitle: {
    ...SambayanPalette.typography.bodyMedium,
  },
  previewFrame: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  capturedActionsRow: {
    flexDirection: 'row',
    gap: SambayanPalette.layout.controlMinGap,
  },
  flexButton: {
    flex: 1,
  },
  actionButton: {
    minHeight: 48,
    borderRadius: SambayanPalette.radii.pill,
    paddingHorizontal: SambayanPalette.spacing.xl,
    paddingVertical: SambayanPalette.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  errorText: {
    ...SambayanPalette.typography.bodyMedium,
  },
});
