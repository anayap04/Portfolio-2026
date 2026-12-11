export const THEME_KEY = 'retro-theme';
export const LOCALE_KEY = 'retro-locale';
export const MOTION_KEY = 'retro-motion';
export const HOUSE_KEY_PREFIX = 'retro-visited';
export const HOUSE_SEQUENCE = ['services', 'projects', 'experience', 'certifications', 'contact'] as const;

export type Locale = 'en' | 'es';
export type Quest = 'consultancy' | 'portfolio';
export type MotionPreference = 'system' | 'reduce' | 'full';
export type HouseKey = (typeof HOUSE_SEQUENCE)[number];

export type HouseDefinition = {
  key: HouseKey;
  title: string;
  hint: string;
  intro: string;
  roofColor: string;
};

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'es';
}

export function isMotionPreference(value: string | null): value is MotionPreference {
  return value === 'system' || value === 'reduce' || value === 'full';
}

export function readStoredMotion(): MotionPreference {
  if (typeof window === 'undefined') return 'system';

  const stored = window.localStorage.getItem(MOTION_KEY);
  return isMotionPreference(stored) ? stored : 'system';
}

export function readStoredTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  const fromStorage = window.localStorage.getItem(THEME_KEY);
  if (fromStorage === 'light' || fromStorage === 'dark') return fromStorage;

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function readStoredLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }

  const fromStorage = window.localStorage.getItem(LOCALE_KEY);
  if (fromStorage === 'en' || fromStorage === 'es') return fromStorage;

  const browserLanguage = navigator.language || navigator.languages?.[0] || 'en';
  return browserLanguage.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function readVisitedHouses(flow: Quest | null): HouseKey[] {
  if (!flow || typeof window === 'undefined') return [];

  try {
    const raw = window.sessionStorage.getItem(`${HOUSE_KEY_PREFIX}-${flow}`);
    return raw ? (JSON.parse(raw) as HouseKey[]) : [];
  } catch {
    return [];
  }
}
