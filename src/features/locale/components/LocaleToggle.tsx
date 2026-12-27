import { type FC, useCallback } from 'react'
import { LuLanguages } from 'react-icons/lu'
import { useLocale } from '../hooks/useLocale.ts'
import { LOCALE_LABELS, SUPPORTED_LOCALES } from '../constants.ts'
import type { Locale } from '../types.ts'
import {
  HEADER_MENU_ITEM_BADGE_CLASS,
  HEADER_MENU_ITEM_NEUTRAL_CLASS,
} from '../../../constants/header-menu.constants.ts'

/**
 * Переключатель языка интерфейса, перебирающий доступные языки по кругу.
 */
export const LocaleToggle: FC = () => {
  const { locale, setLocale, messages } = useLocale()

  const toggleLocale = useCallback(() => {
    setLocale((prevLocale: Locale) => {
      const currentIndex = SUPPORTED_LOCALES.indexOf(prevLocale)

      if (currentIndex === -1) {
        return SUPPORTED_LOCALES[0]
      }

      const nextIndex = (currentIndex + 1) % SUPPORTED_LOCALES.length

      return SUPPORTED_LOCALES[nextIndex]
    })
  }, [setLocale])

  return (
    <button
      className={HEADER_MENU_ITEM_NEUTRAL_CLASS}
      onClick={toggleLocale}
      type="button"
    >
      <div className="flex items-center gap-2 text-sm">
        <LuLanguages className="text-primary text-base shrink-0" />
        <span className="opacity-60 font-medium">{messages.locale.label}</span>
      </div>

      <span className={HEADER_MENU_ITEM_BADGE_CLASS}>
        <span>{LOCALE_LABELS[locale]}</span>
      </span>
    </button>
  )
}
