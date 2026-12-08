import type { AppLanguage } from '@/features/welcome/types';

export const navigationCopy = {
  en: {
    tabs: {
      home: 'Home',
      services: 'Services',
      explore: 'Explore',
      announcements: 'Announcements',
      reports: 'My Reports',
      profile: 'Profile',
    },
  },
  fil: {
    tabs: {
      home: 'Tahanan',
      services: 'Serbisyo',
      explore: 'Tuklasin',
      announcements: 'Abiso',
      reports: 'Mga Ulat',
      profile: 'Profile',
    },
  },
} as const satisfies Record<AppLanguage, { tabs: Record<string, string> }>;
