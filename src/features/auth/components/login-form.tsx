import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { SambayanPalette } from '@/constants/theme';
import { GoogleLogo } from '@/features/auth/components/google-logo';
import { authCopy } from '@/features/auth/copy';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface LoginFormProps {
  language: AppLanguage;
  onSubmit: (credentials: LoginCredentials) => void;
  onGoogleSignIn: () => void;
  onCreateAccount: () => void;
}

export function LoginForm({
  language,
  onSubmit,
  onGoogleSignIn,
  onCreateAccount,
}: LoginFormProps) {
  const theme = useTheme();
  const copy = authCopy[language].login;
  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<'identifier' | 'password' | null>(null);
  const [identifierError, setIdentifierError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleIdentifierChange = (value: string) => {
    setIdentifier(value);
    if (identifierError) setIdentifierError(null);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError) setPasswordError(null);
  };

  const handleSubmit = () => {
    const trimmedIdentifier = identifier.trim();
    let hasError = false;

    if (!trimmedIdentifier) {
      setIdentifierError(copy.validation.identifierRequired);
      hasError = true;
    }

    if (!password) {
      setPasswordError(copy.validation.passwordRequired);
      hasError = true;
    }

    if (hasError) return;

    onSubmit({ identifier: trimmedIdentifier, password });
  };

  const getFieldBorderColor = (
    field: 'identifier' | 'password',
    error: string | null
  ) => {
    if (error) return theme.colors.status.urgentInk;
    if (focusedField === field) return theme.colors.green.accent;
    return theme.colors.border.subtle;
  };

  return (
    <View style={styles.form}>
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.identifierLabel}
        </Text>
        <TextInput
          value={identifier}
          onChangeText={handleIdentifierChange}
          onFocus={() => setFocusedField('identifier')}
          onBlur={() => setFocusedField((curr) => (curr === 'identifier' ? null : curr))}
          placeholder={copy.identifierPlaceholder}
          placeholderTextColor={theme.colors.ink.muted}
          keyboardType="email-address"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordInputRef.current?.focus()}
          accessibilityLabel={copy.identifierLabel}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getFieldBorderColor('identifier', identifierError),
              color: theme.colors.ink.primary,
            },
          ]}
        />
        {identifierError ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {identifierError}
          </Text>
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.passwordLabel}
        </Text>
        <View
          style={[
            styles.passwordFieldWrapper,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getFieldBorderColor('password', passwordError),
            },
          ]}>
          <TextInput
            ref={passwordInputRef}
            value={password}
            onChangeText={handlePasswordChange}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField((curr) => (curr === 'password' ? null : curr))}
            placeholder={copy.passwordPlaceholder}
            placeholderTextColor={theme.colors.ink.muted}
            secureTextEntry={!isPasswordVisible}
            autoComplete="password"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            accessibilityLabel={copy.passwordLabel}
            style={[styles.passwordInput, { color: theme.colors.ink.primary }]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? copy.hidePasswordA11y : copy.showPasswordA11y
            }
            hitSlop={theme.spacing.xs}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            style={styles.visibilityButton}>
            <Text style={[styles.visibilityLabel, { color: theme.colors.ink.secondary }]}>
              {isPasswordVisible ? copy.hidePassword : copy.showPassword}
            </Text>
          </Pressable>
        </View>
        {passwordError ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {passwordError}
          </Text>
        ) : null}
      </View>

      <View style={styles.actionsBlock}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.signInA11y}
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.primaryButton,
            {
              backgroundColor: theme.colors.green.accent,
              opacity: pressed ? 0.88 : 1,
            },
          ]}>
          <Text style={[styles.primaryButtonLabel, { color: theme.colors.green.onAccent }]}>
            {copy.signInButton}
          </Text>
        </Pressable>

        <View style={styles.dividerRow}>
          <View
            style={[styles.dividerLine, { backgroundColor: theme.colors.border.hairline }]}
          />
          <Text style={[styles.dividerText, { color: theme.colors.ink.muted }]}>
            {copy.dividerLabel}
          </Text>
          <View
            style={[styles.dividerLine, { backgroundColor: theme.colors.border.hairline }]}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.googleA11y}
          onPress={onGoogleSignIn}
          style={({ pressed }) => [
            styles.secondaryButton,
            {
              backgroundColor: pressed
                ? theme.colors.surface.level3
                : theme.colors.surface.level2,
              borderColor: theme.colors.border.subtle,
            },
          ]}>
          <GoogleLogo
            size={theme.iconography.compactRowSize}
            color={theme.colors.ink.primary}
          />
          <Text style={[styles.secondaryButtonLabel, { color: theme.colors.ink.primary }]}>
            {copy.googleButton}
          </Text>
        </Pressable>
      </View>

      <View style={styles.footerRow}>
        <Text style={[styles.footerPrompt, { color: theme.colors.ink.secondary }]}>
          {copy.createAccountPrompt}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.createAccountA11y}
          hitSlop={theme.spacing.sm}
          onPress={onCreateAccount}
          style={({ pressed }) => [
            styles.createAccountButton,
            { opacity: pressed ? 0.72 : 1 },
          ]}>
          <Text style={[styles.createAccountLabel, { color: theme.colors.civic.accent }]}>
            {copy.createAccountAction}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: SambayanPalette.spacing.lg,
  },
  fieldGroup: {
    gap: SambayanPalette.spacing.sm,
  },
  fieldLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  input: {
    minHeight: 50,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.lg,
    paddingVertical: SambayanPalette.spacing.md,
    ...SambayanPalette.typography.bodyLarge,
  },
  passwordFieldWrapper: {
    minHeight: 50,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: SambayanPalette.spacing.lg,
    paddingRight: SambayanPalette.spacing.sm,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: SambayanPalette.spacing.md,
    ...SambayanPalette.typography.bodyLarge,
  },
  visibilityButton: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: SambayanPalette.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  visibilityLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  errorText: {
    ...SambayanPalette.typography.bodyMedium,
  },
  actionsBlock: {
    marginTop: SambayanPalette.spacing.xs,
    gap: SambayanPalette.layout.controlMinGap,
  },
  primaryButton: {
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SambayanPalette.spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    ...SambayanPalette.typography.bodyMedium,
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.xl,
    paddingVertical: SambayanPalette.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SambayanPalette.spacing.sm,
  },
  secondaryButtonLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SambayanPalette.spacing.xs,
    marginTop: SambayanPalette.spacing.xs,
  },
  footerPrompt: {
    ...SambayanPalette.typography.bodyMedium,
  },
  createAccountButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SambayanPalette.spacing.xs,
  },
  createAccountLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
});
