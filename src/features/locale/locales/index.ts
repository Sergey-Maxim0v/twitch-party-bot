import { en } from './en.ts'
import { ru } from './ru.ts'
import type { Locale } from '../types.ts'
import type { Messages } from './ru.ts'

/**
 * Словари переводов по поддерживаемым языкам.
 */
export const MESSAGES = {
  ru,
  en,
} as const satisfies Record<Locale, Messages>

export type { Messages }
