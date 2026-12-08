import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { SambayanPalette } from '@/constants/theme';
import { BarangayAccordion } from '@/features/auth/components/barangay-accordion';
import { DataPrivacyConsent } from '@/features/auth/components/data-privacy-consent';
import { IdUploadCard } from '@/features/auth/components/id-upload-card';
import { authCopy, EMAIL_DOMAIN_SUGGESTIONS } from '@/features/auth/copy';
import {
  calculateAge,
  formatBirthdayInput,
  formatPhilippineMobile,
  getPasswordStrength,
  parseBirthday,
  sanitizeUsername,
  type RegisterFieldName,
  type RegisterFormErrors,
  type RegisterFormValues,
} from '@/features/auth/validation';
import { useTheme } from '@/hooks/use-theme';
import type { AppLanguage } from '@/types/language';

export interface RegisterPayload extends RegisterFormValues {
  age: number | null;
}

export type RegisterSubmissionResult =
  | { status: 'success'; payload: RegisterPayload }
  | { status: 'error' };

export interface RegisterFormProps {
  language: AppLanguage;
  onSubmit: (result: RegisterSubmissionResult) => void;
}

export function RegisterForm({ language, onSubmit }: RegisterFormProps) {
  const theme = useTheme();
  const copy = authCopy[language].register;
  const loginCopy = authCopy[language].login;

  const middleNameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const lastNameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const usernameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const birthdayRef = useRef<ComponentRef<typeof TextInput>>(null);
  const mobileRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [values, setValues] = useState<RegisterFormValues>({
    firstName: '',
    middleName: '',
    lastName: '',
    barangay: '',
    username: '',
    email: '',
    birthday: '',
    mobile: '',
    password: '',
    idPhotoUri: '',
    acceptedPrivacy: false,
  });
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [focusedField, setFocusedField] = useState<RegisterFieldName | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const parsedBirthday = parseBirthday(values.birthday);
  const calculatedAge = parsedBirthday ? calculateAge(parsedBirthday) : null;
  const passwordStrength = getPasswordStrength(values.password);
  const showEmailSuggestions =
    values.email.trim().length > 0 && !values.email.includes('@');

  const updateField = <K extends RegisterFieldName>(
    field: K,
    nextValue: RegisterFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleAppendEmailDomain = (domain: string) => {
    const localPart = values.email.trim().replace(/@.*$/, '');
    if (!localPart) return;
    updateField('email', `${localPart}${domain}`);
    birthdayRef.current?.focus();
  };

  const handleSubmit = () => {
    const firstName = values.firstName.trim();
    const middleName = values.middleName.trim();
    const lastName = values.lastName.trim();
    const username = values.username.trim();
    const email = values.email.trim();
    const birthday = values.birthday.trim();
    const mobile = values.mobile.trim();
    const password = values.password;
    const idPhotoUri = values.idPhotoUri;

    // Temporary mock-phase check: any entered input (excluding barangay) shows
    // the success modal without creating an account; completely empty shows failed.
    const hasAnyInput = Boolean(
      firstName ||
        middleName ||
        lastName ||
        username ||
        email ||
        birthday ||
        mobile ||
        password ||
        idPhotoUri
    );

    if (!hasAnyInput) {
      onSubmit({ status: 'error' });
      return;
    }

    onSubmit({
      status: 'success',
      payload: {
        ...values,
        firstName,
        middleName,
        lastName,
        username,
        email,
        age: calculatedAge,
      },
    });
  };

  const getBorderColor = (field: RegisterFieldName) => {
    if (errors[field]) return theme.colors.status.urgentInk;
    if (focusedField === field) return theme.colors.green.accent;
    return theme.colors.border.subtle;
  };

  const strengthColor =
    passwordStrength === 'strong'
      ? theme.colors.green.accent
      : passwordStrength === 'fair'
        ? theme.colors.status.reviewInk
        : theme.colors.status.urgentInk;

  const strengthSegments =
    passwordStrength === 'strong' ? 3 : passwordStrength === 'fair' ? 2 : 1;

  return (
    <View style={styles.form}>
      {/* First Name */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.firstNameLabel}
        </Text>
        <TextInput
          value={values.firstName}
          onChangeText={(text) => updateField('firstName', text)}
          onFocus={() => setFocusedField('firstName')}
          onBlur={() => setFocusedField((c) => (c === 'firstName' ? null : c))}
          placeholder={copy.firstNamePlaceholder}
          placeholderTextColor={theme.colors.ink.muted}
          autoComplete="given-name"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => middleNameRef.current?.focus()}
          accessibilityLabel={copy.firstNameLabel}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('firstName'),
              color: theme.colors.ink.primary,
            },
          ]}
        />
        {errors.firstName ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.firstName}
          </Text>
        ) : null}
      </View>

      {/* Middle Name (Optional) */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.middleNameLabel}
        </Text>
        <TextInput
          ref={middleNameRef}
          value={values.middleName}
          onChangeText={(text) => updateField('middleName', text)}
          onFocus={() => setFocusedField('middleName')}
          onBlur={() => setFocusedField((c) => (c === 'middleName' ? null : c))}
          placeholder={copy.middleNamePlaceholder}
          placeholderTextColor={theme.colors.ink.muted}
          autoComplete="additional-name"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => lastNameRef.current?.focus()}
          accessibilityLabel={copy.middleNameLabel}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('middleName'),
              color: theme.colors.ink.primary,
            },
          ]}
        />
      </View>

      {/* Last Name */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.lastNameLabel}
        </Text>
        <TextInput
          ref={lastNameRef}
          value={values.lastName}
          onChangeText={(text) => updateField('lastName', text)}
          onFocus={() => setFocusedField('lastName')}
          onBlur={() => setFocusedField((c) => (c === 'lastName' ? null : c))}
          placeholder={copy.lastNamePlaceholder}
          placeholderTextColor={theme.colors.ink.muted}
          autoComplete="family-name"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => usernameRef.current?.focus()}
          accessibilityLabel={copy.lastNameLabel}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('lastName'),
              color: theme.colors.ink.primary,
            },
          ]}
        />
        {errors.lastName ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.lastName}
          </Text>
        ) : null}
      </View>

      {/* Barangay Accordion */}
      <BarangayAccordion
        label={copy.barangayLabel}
        placeholder={copy.barangayPlaceholder}
        emptyChoiceLabel={copy.barangayEmptyChoice}
        toggleA11yLabel={copy.barangayToggleA11y}
        selectedValue={values.barangay}
      />

      {/* Username */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.usernameLabel}
        </Text>
        <View
          style={[
            styles.prefixedField,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('username'),
            },
          ]}>
          <Text style={[styles.prefixText, { color: theme.colors.ink.muted }]}>@</Text>
          <TextInput
            ref={usernameRef}
            value={values.username}
            onChangeText={(text) => updateField('username', sanitizeUsername(text))}
            onFocus={() => setFocusedField('username')}
            onBlur={() => setFocusedField((c) => (c === 'username' ? null : c))}
            placeholder={copy.usernamePlaceholder}
            placeholderTextColor={theme.colors.ink.muted}
            autoComplete="username-new"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => emailRef.current?.focus()}
            accessibilityLabel={copy.usernameLabel}
            style={[styles.innerInput, { color: theme.colors.ink.primary }]}
          />
        </View>
        {errors.username ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.username}
          </Text>
        ) : (
          <Text style={[styles.helperText, { color: theme.colors.ink.muted }]}>
            {copy.usernameHelper}
          </Text>
        )}
      </View>

      {/* Email with one-tap domain suggestions */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.emailLabel}
        </Text>
        <TextInput
          ref={emailRef}
          value={values.email}
          onChangeText={(text) => updateField('email', text.replace(/\s/g, ''))}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField((c) => (c === 'email' ? null : c))}
          placeholder={copy.emailPlaceholder}
          placeholderTextColor={theme.colors.ink.muted}
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => birthdayRef.current?.focus()}
          accessibilityLabel={copy.emailLabel}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('email'),
              color: theme.colors.ink.primary,
            },
          ]}
        />
        {showEmailSuggestions ? (
          <View style={styles.domainRow}>
            {EMAIL_DOMAIN_SUGGESTIONS.map((domain) => (
              <Pressable
                key={domain}
                accessibilityRole="button"
                accessibilityLabel={copy.emailDomainA11y(domain)}
                hitSlop={theme.spacing.xs}
                onPress={() => handleAppendEmailDomain(domain)}
                style={({ pressed }) => [
                  styles.domainPill,
                  {
                    backgroundColor: pressed
                      ? theme.colors.surface.level3
                      : theme.colors.surface.level1,
                    borderColor: theme.colors.border.subtle,
                  },
                ]}>
                <Text style={[styles.domainPillText, { color: theme.colors.ink.secondary }]}>
                  {domain}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}
        {errors.email ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.email}
          </Text>
        ) : null}
      </View>

      {/* Birthday + Live Auto-Calculated Age */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.birthdayLabel}
        </Text>
        <View style={styles.birthdayRow}>
          <TextInput
            ref={birthdayRef}
            value={values.birthday}
            onChangeText={(text) => updateField('birthday', formatBirthdayInput(text))}
            onFocus={() => setFocusedField('birthday')}
            onBlur={() => setFocusedField((c) => (c === 'birthday' ? null : c))}
            placeholder={copy.birthdayPlaceholder}
            placeholderTextColor={theme.colors.ink.muted}
            keyboardType="number-pad"
            maxLength={14}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => mobileRef.current?.focus()}
            accessibilityLabel={copy.birthdayLabel}
            style={[
              styles.input,
              styles.birthdayInput,
              {
                backgroundColor: theme.colors.surface.level2,
                borderColor: getBorderColor('birthday'),
                color: theme.colors.ink.primary,
              },
            ]}
          />

          <View
            accessibilityLiveRegion="polite"
            style={[
              styles.ageBadge,
              {
                backgroundColor: theme.colors.surface.level2,
                borderColor: theme.colors.border.subtle,
              },
            ]}>
            <Text
              style={[
                styles.ageBadgeText,
                {
                  color:
                    calculatedAge !== null
                      ? theme.colors.ink.primary
                      : theme.colors.ink.muted,
                },
              ]}>
              {calculatedAge !== null ? copy.ageLabel(calculatedAge) : copy.agePending}
            </Text>
          </View>
        </View>
        {errors.birthday ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.birthday}
          </Text>
        ) : null}
      </View>

      {/* Optional Mobile Number */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.mobileLabel}
        </Text>
        <View
          style={[
            styles.prefixedField,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('mobile'),
            },
          ]}>
          <Text style={[styles.numericPrefix, { color: theme.colors.ink.secondary }]}>
            {copy.mobilePrefix}
          </Text>
          <TextInput
            ref={mobileRef}
            value={values.mobile}
            onChangeText={(text) => updateField('mobile', formatPhilippineMobile(text))}
            onFocus={() => setFocusedField('mobile')}
            onBlur={() => setFocusedField((c) => (c === 'mobile' ? null : c))}
            placeholder={copy.mobilePlaceholder}
            placeholderTextColor={theme.colors.ink.muted}
            keyboardType="phone-pad"
            autoComplete="tel"
            maxLength={12}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => passwordRef.current?.focus()}
            accessibilityLabel={copy.mobileLabel}
            style={[styles.innerInput, styles.tabularInput, { color: theme.colors.ink.primary }]}
          />
        </View>
        {errors.mobile ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.mobile}
          </Text>
        ) : null}
      </View>

      {/* Password + Live Strength Indicator */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.fieldLabel, { color: theme.colors.ink.primary }]}>
          {copy.passwordLabel}
        </Text>
        <View
          style={[
            styles.passwordFieldWrapper,
            {
              backgroundColor: theme.colors.surface.level2,
              borderColor: getBorderColor('password'),
            },
          ]}>
          <TextInput
            ref={passwordRef}
            value={values.password}
            onChangeText={(text) => updateField('password', text)}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField((c) => (c === 'password' ? null : c))}
            placeholder={copy.passwordPlaceholder}
            placeholderTextColor={theme.colors.ink.muted}
            secureTextEntry={!isPasswordVisible}
            autoComplete="password-new"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            accessibilityLabel={copy.passwordLabel}
            style={[styles.innerInput, { color: theme.colors.ink.primary }]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? loginCopy.hidePasswordA11y : loginCopy.showPasswordA11y
            }
            hitSlop={theme.spacing.xs}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            style={styles.visibilityButton}>
            <Text style={[styles.visibilityLabel, { color: theme.colors.ink.secondary }]}>
              {isPasswordVisible ? loginCopy.hidePassword : loginCopy.showPassword}
            </Text>
          </Pressable>
        </View>

        {passwordStrength ? (
          <View style={styles.strengthRow}>
            <View style={styles.strengthBars}>
              {[1, 2, 3].map((segment) => (
                <View
                  key={segment}
                  style={[
                    styles.strengthSegment,
                    {
                      backgroundColor:
                        segment <= strengthSegments
                          ? strengthColor
                          : theme.colors.surface.level3,
                    },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.strengthLabel, { color: strengthColor }]}>
              {copy.strength[passwordStrength]}
            </Text>
          </View>
        ) : null}

        {errors.password ? (
          <Text
            accessibilityRole="alert"
            style={[styles.errorText, { color: theme.colors.status.urgentInk }]}>
            {errors.password}
          </Text>
        ) : (
          <Text style={[styles.helperText, { color: theme.colors.ink.muted }]}>
            {copy.passwordHelper}
          </Text>
        )}
      </View>

      {/* Required Live Valid ID Photo Capture */}
      <IdUploadCard
        language={language}
        photoUri={values.idPhotoUri}
        error={errors.idPhotoUri}
        onChangePhoto={(uri) => updateField('idPhotoUri', uri)}
      />

      {/* Data Privacy Act of 2012 (RA 10173) Notice & Consent */}
      <DataPrivacyConsent
        language={language}
        accepted={values.acceptedPrivacy}
        error={errors.acceptedPrivacy}
        onToggle={(accepted) => updateField('acceptedPrivacy', accepted)}
      />

      {/* Primary Submit CTA */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={copy.submitA11y}
        onPress={handleSubmit}
        style={({ pressed }) => [
          styles.primaryButton,
          {
            backgroundColor: theme.colors.green.accent,
            opacity: pressed ? 0.88 : 1,
          },
        ]}>
        <Text style={[styles.primaryButtonLabel, { color: theme.colors.green.onAccent }]}>
          {copy.submitButton}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: SambayanPalette.spacing.xxl,
  },
  fieldGroup: {
    gap: SambayanPalette.spacing.sm,
  },
  fieldLabel: {
    ...SambayanPalette.typography.labelLarge,
  },
  input: {
    minHeight: 52,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.lg,
    paddingVertical: SambayanPalette.spacing.md,
    ...SambayanPalette.typography.bodyLarge,
  },
  prefixedField: {
    minHeight: 52,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SambayanPalette.spacing.lg,
    gap: SambayanPalette.spacing.xs,
  },
  prefixText: {
    ...SambayanPalette.typography.bodyLarge,
  },
  numericPrefix: {
    ...SambayanPalette.typography.bodyLarge,
    fontVariant: ['tabular-nums'],
  },
  innerInput: {
    flex: 1,
    paddingVertical: SambayanPalette.spacing.md,
    ...SambayanPalette.typography.bodyLarge,
  },
  tabularInput: {
    fontVariant: ['tabular-nums'],
  },
  domainRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SambayanPalette.spacing.sm,
  },
  domainPill: {
    minHeight: 36,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  domainPillText: {
    ...SambayanPalette.typography.labelSmall,
  },
  birthdayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SambayanPalette.layout.controlMinGap,
  },
  birthdayInput: {
    flex: 1,
    fontVariant: ['tabular-nums'],
  },
  ageBadge: {
    minHeight: 50,
    minWidth: 108,
    borderRadius: SambayanPalette.radii.input,
    borderWidth: 1,
    paddingHorizontal: SambayanPalette.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ageBadgeText: {
    ...SambayanPalette.typography.numericCode,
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
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SambayanPalette.spacing.md,
  },
  strengthBars: {
    flex: 1,
    flexDirection: 'row',
    gap: SambayanPalette.spacing.xs,
  },
  strengthSegment: {
    flex: 1,
    height: 4,
    borderRadius: SambayanPalette.radii.pill,
  },
  strengthLabel: {
    ...SambayanPalette.typography.labelSmall,
  },
  helperText: {
    ...SambayanPalette.typography.bodyMedium,
  },
  errorText: {
    ...SambayanPalette.typography.bodyMedium,
  },
  primaryButton: {
    marginTop: SambayanPalette.spacing.sm,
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
