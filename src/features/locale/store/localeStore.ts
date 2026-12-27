import { LOCALE_STORAGE_KEY } from '../../../constants/storage.constants.ts'
import { DEFAULT_LOCALE } from '../constants.ts'
import type { Locale } from '../types.ts'
import type { Messages } from '../locales/index.ts'
import { ru } from '../locales/ru.ts'
import { parseLocale } from '../utils/parseLocale.ts'

/**
 * Текущее состояние языка вне React-дерева.
 */
interface LocaleStoreState {
  locale: Locale;
  messages: Messages;
}

const readInitialLocale = (): Locale => {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (raw === null) return DEFAULT_LOCALE

    return parseLocale(JSON.parse(raw)).value
  } catch {
    return DEFAULT_LOCALE
  }
}

const initialLocale = readInitialLocale()

let state: LocaleStoreState = {
  locale: initialLocale,
  messages: ru,
}

const listeners = new Set<() => void>()

const notify = (): void => {
  listeners.forEach(listener => listener())
}

/**
 * Возвращает текущий язык и словарь переводов для кода вне React.
 */
export const getLocaleState = (): LocaleStoreState => state

/**
 * Возвращает текущий язык интерфейса для кода вне React.
 */
export const getLocale = (): Locale => state.locale

/**
 * Возвращает словарь переводов для текущего языка.
 */
export const getMessages = (): Messages => state.messages

/**
 * Возвращает значение из словаря текущего языка.
 *
 * @param select - Функция выбора значения из словаря.
 * @returns Выбранное значение.
 */
export const t = <T>(select: (messages: Messages) => T): T => select(state.messages)

/**
 * Синхронизирует внешнее хранилище языка с состоянием React-провайдера.
 *
 * @param locale - Выбранный язык интерфейса.
 */
export const setLocaleState = (locale: Locale): void => {
  if (state.locale === locale) return

  state = { locale, messages: ru }
  notify()
}

export const setLocaleMessages = (locale: Locale, messages: Messages): void => {
  state = { locale, messages }
  notify()
}

/**
 * Подписывает слушателя на изменения языка вне React.
 *
 * @param listener - Функция, вызываемая при смене языка.
 * @returns Функция отписки.
 */
export const subscribeLocale = (listener: () => void): (() => void) => {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}
