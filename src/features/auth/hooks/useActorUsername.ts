import { useAuth } from './useAuth.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/**
 * Возвращает отображаемое имя текущего актора для журнала приложения.
 *
 * @param fallback - Имя, если ни профиль, ни сессия недоступны.
 */
export const useActorUsername = (fallback?: string): string => {
  const { userDisplayName, session } = useAuth()
  const { messages } = useLocale()
  const resolvedFallback = fallback?.trim() || messages.appLogs.fallbackActor

  return userDisplayName ?? session?.login ?? resolvedFallback
}
