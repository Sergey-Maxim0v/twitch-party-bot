import { type FC } from 'react'
import { LuClockAlert, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../../features/auth/hooks/useAuth.ts'
import { TWITCH_AUTH_UI_MESSAGES } from '../../constants/auth.constants.ts'

/**
 * Неблокирующее предупреждение об истечении сессии Twitch поверх рабочей области.
 */
export const SessionExpiredBanner: FC = () => {
  const { isSessionExpired, isAuthenticated, login } = useAuth()

  if (!isSessionExpired || isAuthenticated) return null

  return (
    <div className="shrink-0 px-4 pt-3">
      <div className="alert alert-warning text-sm" role="alert">
        <LuClockAlert className="text-lg shrink-0" />
        <span className="flex-1">{TWITCH_AUTH_UI_MESSAGES.SESSION_EXPIRED}</span>
        <button
          className="btn btn-primary btn-sm shrink-0 flex items-center gap-2"
          onClick={login}
          type="button"
        >
          <LuTwitch className="text-base" />
          <span>Войти</span>
        </button>
      </div>
    </div>
  )
}
