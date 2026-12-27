import { type FC, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../../../hooks/useLocalStorage.ts'
import { LOCALE_STORAGE_KEY } from '../../../constants/storage.constants.ts'
import { DEFAULT_LOCALE } from '../constants.ts'
import { ru } from '../locales/ru.ts'
import type { Messages } from '../locales/index.ts'
import { parseLocale } from '../utils/parseLocale.ts'
import { setLocaleMessages, setLocaleState } from '../store/localeStore.ts'
import type { ChildrenProps } from '../../../types/common.types.ts'
import type { Locale } from '../types.ts'
import { LocaleContext } from './LocaleInstance.ts'

/**
 * Провайдер языка интерфейса с сохранением выбора в localStorage.
 * Синхронизирует атрибут `lang` у документа и внешнее хранилище языка с выбранным языком.
 */
export const LocaleProvider: FC<ChildrenProps> = ({ children }) => {
  const [locale, setLocale] = useLocalStorage<Locale>(
    LOCALE_STORAGE_KEY,
    DEFAULT_LOCALE,
    { sanitize: parseLocale },
  )

  const [messages, setMessages] = useState<Messages>(ru)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    if (locale === 'ru') {
      setLocaleMessages(locale, ru)
      return
    }

    setLocaleState(locale)
    let active = true
    void import('../locales/en.ts').then(({ en }) => {
      if (!active) return
      setMessages(en)
      setLocaleMessages(locale, en)
    })

    return () => {
      active = false
    }
  }, [locale])

  const value = useMemo(
    () => ({ locale, setLocale, messages }),
    [locale, setLocale, messages],
  )

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  )
}
