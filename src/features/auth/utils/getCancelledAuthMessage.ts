import { AUTH_STATE_VALIDATION_RESULTS } from '../../../constants/auth.constants.ts'
import { getMessages } from '../../../features/locale/store/localeStore.ts'
import type { AuthStateValidationResult } from '../types'

/**
 * Подбирает текст ошибки для входа, прерванного до ответа Twitch.
 *
 * @param result - Результат проверки попытки входа.
 * @returns Текст ошибки для показа пользователю.
 */
export const getCancelledAuthMessage = (result: AuthStateValidationResult): string => {
  const { errors } = getMessages().auth

  return result === AUTH_STATE_VALIDATION_RESULTS.EXPIRED
    ? errors.authStateExpired
    : errors.authCancelled
}
