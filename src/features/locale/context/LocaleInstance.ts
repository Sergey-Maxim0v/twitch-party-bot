import { type Dispatch, type SetStateAction, createContext } from 'react'
import type { Locale } from '../types.ts'
import type { Messages } from '../locales/index.ts'

export interface LocaleContextType {
  locale: Locale;
  setLocale: Dispatch<SetStateAction<Locale>>;
  messages: Messages;
}

/**
 * React-контекст выбранного языка интерфейса.
 */
export const LocaleContext = createContext<LocaleContextType | undefined>(undefined)
