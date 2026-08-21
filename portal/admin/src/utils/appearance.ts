import { LOCALE_KEY, THEME_KEY } from '@/config'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/locale'

export function loadDark(): boolean {
  return localStorage.getItem(THEME_KEY) === 'dark'
}

export function applyDarkClass(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}

export function persistDark(dark: boolean) {
  localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
}

export function loadLocale(): Locale {
  const saved = localStorage.getItem(LOCALE_KEY)
  return isLocale(saved) ? saved : DEFAULT_LOCALE
}

export function persistLocale(locale: Locale) {
  localStorage.setItem(LOCALE_KEY, locale)
}
