import { type FC } from 'react'
import { LuClockAlert, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../../features/auth/hooks/useAuth.ts'
import {
  TWITCH_AUTH_UI_MESSAGES,
  TWITCH_SESSION_EXPIRED_MODAL_UI_MESSAGES,
} from '../../constants/auth.constants.ts'
import { useSocketContext } from '../../services/socket/hooks/useSocketContext.ts'
import { useEscapeKey } from '../../hooks/useEscapeKey.ts'

/**
 * Модальное окно об истечении или отзыве сессии Twitch с возможностью
 * продолжить работу в ручном режиме без повторного входа.
 */
export const SessionExpiredModal: FC = () => {
  const { isSessionExpired, isAuthenticated, login, dismissSessionExpired } = useAuth()
  const { resetConnectionStatus } = useSocketContext()

  const isVisible = isSessionExpired && !isAuthenticated

  const handleClose = (): void => {
    dismissSessionExpired()
    resetConnectionStatus()
  }

  const handleLogin = (): void => {
    dismissSessionExpired()
    login()
  }

  useEscapeKey(handleClose, isVisible)

  if (!isVisible) return null

  return (
    <div
      aria-modal="true"
      className="modal modal-open z-200"
      role="dialog"
    >
      <div className="modal-box max-w-md flex flex-col items-center text-center gap-4 p-6">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <LuClockAlert className="text-2xl" />
        </div>

        <h3 className="font-bold text-xl text-base-content">
          {TWITCH_SESSION_EXPIRED_MODAL_UI_MESSAGES.TITLE}
        </h3>

        <p className="text-sm text-base-content/60">
          {TWITCH_AUTH_UI_MESSAGES.SESSION_EXPIRED}
        </p>

        <div className="modal-action w-full mt-2 flex gap-2">
          <button
            className="btn btn-ghost btn-sm flex-1"
            onClick={handleClose}
            type="button"
          >
            {TWITCH_SESSION_EXPIRED_MODAL_UI_MESSAGES.MANUAL_MODE}
          </button>

          <button
            className="btn btn-primary btn-sm flex-1 flex items-center gap-2"
            onClick={handleLogin}
            type="button"
          >
            <LuTwitch className="text-base" />
            <span>{TWITCH_SESSION_EXPIRED_MODAL_UI_MESSAGES.LOGIN}</span>
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="modal-backdrop bg-black/40 backdrop-blur-xs cursor-pointer"
        onClick={handleClose}
      />
    </div>
  )
}
