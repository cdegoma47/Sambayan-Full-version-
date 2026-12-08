import type { AppLanguage, LanguageOption } from '@/features/welcome/types';

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: 'en',
    label: 'English',
    secondaryLabel: '(Default)',
  },
  {
    code: 'fil',
    label: 'Filipino',
  },
] as const;

export const welcomeCopy = {
  en: {
    headlineLead: 'Your',
    headlineHighlight: 'barangay',
    headlineTail: 'in your pocket.',
    headlineA11y: 'Your barangay in your pocket.',
    subheadline:
      'Request clearances, read official advisories, and report local issues without the long lines.',
    continueButton: 'Continue',
    continueA11y: 'Continue to Sambayan',
    languageButton: (languageLabel: string) => `Language: ${languageLabel}`,
    languageButtonA11y: (languageLabel: string) =>
      `Change language. Currently set to ${languageLabel}`,
    sheetTitle: 'Choose language',
    closeSheetA11y: 'Close language selector',
    illustrationA11y:
      'Illustration of barangay residents gathered around a man holding a smartphone, all looking directly at the phone',
  },
  fil: {
    headlineLead: 'Iyong',
    headlineHighlight: 'barangay',
    headlineTail: 'sa isang pindot.',
    headlineA11y: 'Iyong barangay sa isang pindot.',
    subheadline:
      'Mag-request ng clearance, basahin ang abiso, at mag-ulat ng isyu nang walang pila.',
    continueButton: 'Magpatuloy',
    continueA11y: 'Magpatuloy sa Sambayan',
    languageButton: (languageLabel: string) => `Wika: ${languageLabel}`,
    languageButtonA11y: (languageLabel: string) =>
      `Palitan ang wika. Kasalukuyang nakatakda sa ${languageLabel}`,
    sheetTitle: 'Pumili ng wika',
    closeSheetA11y: 'Isara ang pagpili ng wika',
    illustrationA11y:
      'Ilustrasyon ng mga residente ng barangay na nakapalibot sa isang lalaking may hawak na cellphone, lahat ay nakatingin sa screen',
  },
} as const;

export function getLanguageLabel(code: AppLanguage): string {
  const match = LANGUAGE_OPTIONS.find((option) => option.code === code);
  return match ? match.label : LANGUAGE_OPTIONS[0].label;
}
