import { type FC } from 'react'
import { useAuth } from '../hooks/useAuth.ts'
import { TWITCH_AUTH_STAGES } from '../types'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/**
 * Модальное окно, отражающее текущую стадию авторизации Twitch.
 */
export const AuthModal: FC = () => {
  const { messages } = useLocale()
  const {
    isModalOpen,
    authStage,
    error,
    login,
    isStoragePersistent,
    closeModal,
  } = useAuth()

  if (!isModalOpen) return null

  const { auth } = messages

  return (
    <div className="modal modal-open z-200">
      <div className="modal-box max-w-sm flex flex-col items-center text-center p-6 gap-4">

        {authStage === TWITCH_AUTH_STAGES.VALIDATING && (
          <>
            <span className="loading loading-ring loading-lg text-secondary"></span>
            <h3 className="font-bold text-lg">
              {auth.modal.validatingTitle}
            </h3>
            <p className="text-sm text-base-content/70">
              {auth.modal.validatingDescription}
            </p>
          </>
        )}

        {authStage === TWITCH_AUTH_STAGES.SUCCESS && (
          <>
            <div
              className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center text-success"
            >
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="font-bold text-lg text-success">
              {auth.modal.successTitle}
            </h3>
            <p className="text-sm text-base-content/70">
              {auth.modal.successDescription}
            </p>
            {!isStoragePersistent && (
              <p className="text-xs text-warning">
                {auth.errors.storagePersistenceUnavailable}
              </p>
            )}
          </>
        )}

        {authStage === TWITCH_AUTH_STAGES.ERROR && (
          <>
            <div className="w-12 h-12 rounded-full bg-error/20 flex items-center justify-center text-error">
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <h3 className="font-bold text-lg text-error">
              {auth.modal.errorTitle}
            </h3>
            <p className="text-sm text-error/90 max-w-xs wrap-break-word">
              {error || auth.errors.unknownAuth}
            </p>
            <div className="modal-action grid grid-cols-2 gap-2 w-full mt-2">
              <button className="btn btn-primary btn-sm" onClick={login}>
                {auth.modal.retry}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={closeModal}>
                {auth.modal.close}
              </button>
            </div>
          </>
        )}

      </div>
      <div className="modal-backdrop bg-black/60"></div>
    </div>
  )
}
