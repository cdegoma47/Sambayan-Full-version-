import type { AppLanguage } from '@/types/language';

export type { AppLanguage };

export interface LanguageOption {
  readonly code: AppLanguage;
  readonly label: string;
  readonly secondaryLabel?: string;
}

export interface AnchorRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}
