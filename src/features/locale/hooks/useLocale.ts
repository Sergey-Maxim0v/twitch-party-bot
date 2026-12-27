import { useContext } from 'react'
import { LocaleContext } from '../context/LocaleInstance.ts'

/**
 * Предоставляет доступ к выбранному языку интерфейса.
 *
 * @returns Текущий язык и функция для его изменения.
 * @throws {Error} Если хук используется вне `LocaleProvider`.
 */
export const useLocale = () => {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }

  return context
}
