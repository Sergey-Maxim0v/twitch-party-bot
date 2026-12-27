import { type FC, useState, type MouseEvent } from 'react'
import { LuMessageSquare, LuUserRound, LuUserRoundPlus } from 'react-icons/lu'
import { useQueue } from '../hooks/useQueue.ts'
import { useActorUsername } from '../../auth/hooks/useActorUsername.ts'
import { APP_LOG_SOURCES } from '../../app-logs/types.ts'
import { QUEUE_PLAYER_SOURCE, type QueuePlayerFormData } from '../types.ts'
import { QueueRoleToggle } from './QueueRoleToggle.tsx'
import {
  PANEL_ACTION_BUTTON_BASE_CLASS,
  PANEL_SUBTLE_PRIMARY_BUTTON_CLASS,
  PANEL_TEXT_INPUT_PLACEHOLDER_CLASS,
  PANEL_TEXT_INPUT_SURFACE_CLASS,
} from '../../../constants/ui.constants.ts'
import type { ClassNameProps } from '../../../types/common.types.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/**
 * Форма ручного добавления игрока в очередь.
 */
export const QueueForm: FC<ClassNameProps> = ({ className = '' }) => {
  const { addPlayerToQueue } = useQueue()
  const { messages } = useLocale()
  const actorUsername = useActorUsername('')

  const [username, setUsername] = useState<string>('')
  const [messageText, setMessageText] = useState<string>('')
  const [isMod, setIsMod] = useState<boolean>(false)
  const [isSub, setIsSub] = useState<boolean>(false)
  const [isVip, setIsVip] = useState<boolean>(false)

  const handleAddPlayer = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault()

    const trimmedUsername = username.trim()
    if (!trimmedUsername) return

    const timestamp = Date.now()
    const generatedId = `manual-${timestamp}-${Math.random().toString(36).substring(2, 9)}`
    const lowerCaseUser = trimmedUsername.toLowerCase()

    const playerData: QueuePlayerFormData = {
      rawMessage: messageText.trim(),
      username: lowerCaseUser,
      displayedUsername: trimmedUsername,
      userId: generatedId,
      isModerator: isMod,
      isSubscriber: isSub,
      isVip,
      playerSource: QUEUE_PLAYER_SOURCE.APP,
    }

    addPlayerToQueue({
      playerData,
      source: APP_LOG_SOURCES.STREAMER_UI,
      actorUsername,
      customTimestamp: timestamp,
    })

    setUsername('')
    setMessageText('')
    setIsSub(false)
    setIsMod(false)
    setIsVip(false)
  }

  return (
    <form className={`flex flex-col gap-2.5 ${className}`}>
      <div className="flex w-full flex-col gap-2">
        <label
          className={`input input-sm h-9 w-full gap-2 px-3 transition-all
            focus-within:border-primary/50 focus-within:ring-2
            focus-within:ring-primary/15 focus-within:outline-none ${PANEL_TEXT_INPUT_SURFACE_CLASS}`}
        >
          <LuUserRound className="h-3.5 w-3.5 shrink-0 text-base-content/50" />
          <input
            aria-label={messages.queue.form.usernameAria}
            autoComplete="off"
            className={`grow border-0 bg-transparent p-0 outline-none
              focus:outline-none ${PANEL_TEXT_INPUT_PLACEHOLDER_CLASS}`}
            onChange={e => setUsername(e.target.value)}
            placeholder={messages.queue.form.usernamePlaceholder}
            required
            type="text"
            value={username}
          />
        </label>

        <label
          className={`input input-sm h-9 w-full gap-2 px-3 transition-all
            focus-within:border-primary/50 focus-within:ring-2
            focus-within:ring-primary/15 focus-within:outline-none ${PANEL_TEXT_INPUT_SURFACE_CLASS}`}
        >
          <LuMessageSquare className="h-3.5 w-3.5 shrink-0 text-base-content/50" />
          <input
            aria-label={messages.queue.form.messageAria}
            autoComplete="off"
            className={`grow border-0 bg-transparent p-0 outline-none
              focus:outline-none ${PANEL_TEXT_INPUT_PLACEHOLDER_CLASS}`}
            onChange={e => setMessageText(e.target.value)}
            placeholder={messages.queue.form.messagePlaceholder}
            type="text"
            value={messageText}
          />
        </label>
      </div>

      <div className="flex flex-row items-center gap-1.5">
        <QueueRoleToggle checked={isMod} label={messages.queue.player.moderator} onChange={setIsMod} toggleClassName="toggle-success" />
        <QueueRoleToggle checked={isSub} label={messages.queue.player.subscriber} onChange={setIsSub} toggleClassName="toggle-primary" />
        <QueueRoleToggle checked={isVip} label="VIP" onChange={setIsVip} toggleClassName="toggle-warning" />
      </div>

      <button
        className={`${PANEL_ACTION_BUTTON_BASE_CLASS} btn-block h-9 min-h-9 w-full ${PANEL_SUBTLE_PRIMARY_BUTTON_CLASS} disabled:border-base-300/70 disabled:bg-base-100/40 disabled:text-base-content/50 disabled:shadow-none`}
        disabled={!username.trim()}
        onClick={handleAddPlayer}
        type="submit"
      >
        <LuUserRoundPlus className="h-4 w-4 shrink-0" />
        <span>{messages.queue.form.add}</span>
      </button>
    </form>
  )
}
