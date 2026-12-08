export type PasswordStrengthLevel = 'weak' | 'fair' | 'strong';

export interface RegisterFormValues {
  firstName: string;
  middleName: string;
  lastName: string;
  barangay: string;
  username: string;
  email: string;
  birthday: string;
  mobile: string;
  password: string;
  idPhotoUri: string;
  acceptedPrivacy: boolean;
}

export type RegisterFieldName = keyof RegisterFormValues;
export type RegisterFormErrors = Partial<Record<RegisterFieldName, string>>;

const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_AGE = 13;
const MAX_AGE = 120;

export function sanitizeUsername(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20);
}

export function formatBirthdayInput(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} / ${digits.slice(2, 4)} / ${digits.slice(4)}`;
}

export function formatPhilippineMobile(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

export function parseBirthday(formatted: string): Date | null {
  const digits = formatted.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const month = Number(digits.slice(0, 2));
  const day = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900) {
    return null;
  }

  const candidate = new Date(year, month - 1, day);
  if (
    candidate.getFullYear() !== year ||
    candidate.getMonth() !== month - 1 ||
    candidate.getDate() !== day
  ) {
    return null;
  }

  return candidate;
}

export function calculateAge(birthDate: Date, today: Date = new Date()): number | null {
  if (birthDate > today) return null;

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  if (age < 0 || age > MAX_AGE) return null;
  return age;
}

export function getPasswordStrength(password: string): PasswordStrengthLevel | null {
  if (!password) return null;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-zA-Z]/.test(password) && /\d/.test(password)) score += 1;
  if (password.length >= 12 || /[^a-zA-Z0-9]/.test(password)) score += 1;

  if (score <= 1) return 'weak';
  if (score === 2) return 'fair';
  return 'strong';
}

export function isValidUsername(username: string): boolean {
  return USERNAME_PATTERN.test(username);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isEligibleAge(age: number): boolean {
  return age >= MIN_AGE && age <= MAX_AGE;
}
