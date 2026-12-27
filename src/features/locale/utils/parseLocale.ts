import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '../constants.ts'
import type { SanitizedValue } from '../../../hooks/types/storage.types.ts'
import type { Locale } from '../types.ts'

const isLocale = (value: unknown): value is Locale => (
  typeof value === 'string' && SUPPORTED_LOCALES.includes(value as Locale)
)

/**
 * Проверяет сохранённый язык интерфейса.
 *
 * @param value - Значение из хранилища.
 * @returns Язык интерфейса или значение по умолчанию и признак некорректного значения.
 */
export const parseLocale = (value: unknown): SanitizedValue<Locale> => {
  if (isLocale(value)) {
    return { value, isInvalid: false }
  }

  return { value: DEFAULT_LOCALE, isInvalid: true }
}
