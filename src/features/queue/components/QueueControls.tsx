import { type FC, useCallback } from 'react'
import { LuFlag, LuPower } from 'react-icons/lu'
import { useQueue } from '../hooks/useQueue.ts'
import { useActorUsername } from '../../auth/hooks/useActorUsername.ts'
import { APP_LOG_SOURCES } from '../../app-logs/types.ts'
import type { ClassNameProps } from '../../../types/common.types.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import {
  PANEL_ACTION_BUTTON_BASE_CLASS,
  PANEL_SUBTLE_PRIMARY_BUTTON_CLASS,
} from '../../../constants/ui.constants.ts'

const QUEUE_CONTROL_BUTTON_CLASS = `${PANEL_ACTION_BUTTON_BASE_CLASS} btn-block h-10 min-h-10 px-3 shadow-none`
const QUEUE_CONTROL_ICON_CLASS = 'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'

/**
 * Кнопки открытия и закрытия очереди, а также завершения текущей сессии.
 */
export const QueueControls: FC<ClassNameProps> = ({ className = '' }) => {
  const { isQueueOpen, openQueue, closeQueue, finishActiveQueue } = useQueue()
  const { messages } = useLocale()
  const actorUsername = useActorUsername('')

  const handleFinishActiveQueue = useCallback(() => {
    finishActiveQueue({ source: APP_LOG_SOURCES.STREAMER_UI, actorUsername })
  }, [finishActiveQueue, actorUsername])

  const handleQueueToggle = useCallback(() => {
    if(isQueueOpen) {
      closeQueue({ source: APP_LOG_SOURCES.STREAMER_UI, actorUsername })
    } else {
      openQueue({ source: APP_LOG_SOURCES.STREAMER_UI, actorUsername })
    }
  }, [isQueueOpen, closeQueue, actorUsername, openQueue])

  const toggleButtonClass = isQueueOpen
    ? 'border-error/30 bg-error/10 text-error hover:border-error/40 hover:bg-error/15'
    : PANEL_SUBTLE_PRIMARY_BUTTON_CLASS

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <button
        className={`${QUEUE_CONTROL_BUTTON_CLASS} ${toggleButtonClass}`}
        onClick={handleQueueToggle}
        type="button"
      >
        <span className={isQueueOpen ? 'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-error/15 text-error' : QUEUE_CONTROL_ICON_CLASS}>
          <LuPower className="h-3.5 w-3.5" />
        </span>
        <span className="truncate">
          {isQueueOpen ? messages.queue.controls.close : messages.queue.controls.open}
        </span>
      </button>

      <button
        className={`${QUEUE_CONTROL_BUTTON_CLASS} border border-base-300/70 bg-base-100/40 text-base-content/70 hover:border-primary/30 hover:bg-primary/10 hover:text-primary`}
        onClick={handleFinishActiveQueue}
        type="button"
      >
        <span className={QUEUE_CONTROL_ICON_CLASS}>
          <LuFlag className="h-3.5 w-3.5" />
        </span>
        <span className="truncate">{messages.queue.controls.finish}</span>
      </button>
    </div>
  )
}
