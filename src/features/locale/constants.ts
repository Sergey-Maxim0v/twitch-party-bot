import { detectLocale } from './utils/detectLocale.ts'
import type { Locale } from './types.ts'

/**
 * Поддерживаемые языки интерфейса.
 */
export const SUPPORTED_LOCALES = ['ru', 'en'] as const satisfies readonly Locale[]

/**
 * Язык интерфейса по умолчанию.
 * Русский — если в настройках браузера найден русский язык, иначе английский.
 */
export const DEFAULT_LOCALE: Locale = detectLocale()

/**
 * Отображаемые коды языков в переключателе.
 */
export const LOCALE_LABELS: Record<Locale, string> = {
  ru: 'RU',
  en: 'EN',
}
