import { type FC, useSyncExternalStore } from 'react'
import { LuRefreshCw, LuX } from 'react-icons/lu'
import { ANNOUNCEMENT_ACTION_BUTTON_CLASS, ANNOUNCEMENT_ALERT_CLASS } from '../../../constants/ui.constants.ts'
import { pwaUpdateToastStore } from '../../../pwa/updateToastStore.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/**
 * Неблокирующее уведомление о доступном обновлении PWA.
 */
export const UpdateToast: FC = () => {
  const { messages } = useLocale()
  const isUpdateAvailable = useSyncExternalStore(
    pwaUpdateToastStore.subscribe,
    pwaUpdateToastStore.getSnapshot,
    pwaUpdateToastStore.getSnapshot,
  )

  if (!isUpdateAvailable) return null

  return (
    <div className="toast toast-end toast-bottom z-50">
      <div className={`${ANNOUNCEMENT_ALERT_CLASS} max-w-sm`} role="status">
        <LuRefreshCw className="text-lg shrink-0" />
        <span className="flex-1">{messages.pwa.updateMessage}</span>
        <button
          className={`${ANNOUNCEMENT_ACTION_BUTTON_CLASS} flex items-center gap-1`}
          onClick={pwaUpdateToastStore.hide}
          type="button"
        >
          <LuX className="text-base" />
          <span>{messages.pwa.close}</span>
        </button>
      </div>
    </div>
  )
}
