import { TWITCH_AUTH_ERRORS } from '../../../constants/auth.constants.ts'
import { getMessages } from '../../../features/locale/store/localeStore.ts'

/**
 * Приводит ошибку авторизации к тексту для интерфейса.
 *
 * @param error - Код или описание ошибки от Twitch.
 * @returns Текст ошибки для показа пользователю.
 */
export const formatAuthError = (error: string): string => {
  const { errors } = getMessages().auth

  return error === TWITCH_AUTH_ERRORS.CSRF_FAILED
    ? errors.csrfFailed
    : `${errors.denied} ${error}`
}

/**
 * Возвращает безопасный для интерфейса текст ошибки.
 *
 * @param error - Пойманная ошибка.
 * @param fallback - Текст для неизвестных и браузерных ошибок.
 * @returns Сообщение для пользователя.
 */
export const getAuthErrorMessage = (error: unknown, fallback: string): string => {
  if (!(error instanceof Error)) return fallback

  if (typeof DOMException !== 'undefined' && error instanceof DOMException) return fallback

  return error.message || fallback
}
