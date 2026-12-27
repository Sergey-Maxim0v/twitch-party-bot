import type { Locale } from '../types.ts'

/**
 * Определяет язык интерфейса по настройкам браузера.
 *
 * @returns `ru`, если в настройках браузера найден русский язык, иначе `en`.
 */
export const detectLocale = (): Locale => {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]

  const hasRussian = languages.some(language => language?.toLowerCase().split('-')[0] === 'ru')

  return hasRussian ? 'ru' : 'en'
}
