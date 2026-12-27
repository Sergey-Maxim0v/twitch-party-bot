import { AUTH_STATE_VALIDATION_RESULTS } from '../../../constants/auth.constants.ts'
import { getMessages } from '../../../features/locale/store/localeStore.ts'
import type { AuthStateValidationResult } from '../types'

/**
 * Преобразует результат проверки `state` в текст ошибки.
 *
 * @param result - Результат проверки попытки входа.
 * @returns Текст ошибки или `null`, если проверка пройдена.
 */
export const getStateErrorMessage = (result: AuthStateValidationResult): string | null => {
  const { errors } = getMessages().auth

  if (result === AUTH_STATE_VALIDATION_RESULTS.UNAVAILABLE) return errors.authStateUnavailable
  if (result === AUTH_STATE_VALIDATION_RESULTS.EXPIRED) return errors.authStateExpired
  if (result === AUTH_STATE_VALIDATION_RESULTS.INVALID) return errors.csrfFailed

  return null
}
