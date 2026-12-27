import { getMessages } from '../../../features/locale/store/localeStore.ts'

let isCleanupErrorReported = false

/**
 * Убирает OAuth-параметры из адресной строки, чтобы токен не остался в истории браузера.
 */
export const clearAuthRedirectUrl = (): void => {
  if (!window.location.hash && !window.location.search) return

  try {
    window.history.replaceState(null, '', window.location.pathname)
  } catch (error) {
    if (isCleanupErrorReported) return

    isCleanupErrorReported = true
    console.error(getMessages().auth.sessionErrors.redirectCleanupFailed, error)
  }
}
