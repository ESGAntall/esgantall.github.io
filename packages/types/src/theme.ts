export type ThemeMode = 'light' | 'dark';

export type Locale = 'en' | 'vi';

export type LocalizedText = Record<Locale, string>;

export const THEME_STORAGE_KEY = 'esgantall-theme';
export const LOCALE_STORAGE_KEY = 'esgantall-locale';
export const DEFAULT_THEME: ThemeMode = 'light';
export const DEFAULT_LOCALE: Locale = 'vi';
