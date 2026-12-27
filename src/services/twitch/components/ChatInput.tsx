import { useState, useRef, useEffect, type ChangeEvent, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { LuSend } from 'react-icons/lu'
import { useSocketContext } from '../../socket/hooks/useSocketContext.ts'
import { TWITCH_CHAT_MESSAGE_MAX_LENGTH, TWITCH_CHAT_MESSAGE_MIN_LENGTH } from '../../../constants/twitch.constants.ts'
import { TWITCH_CHAT_ACCESS_STATUSES } from '../../socket/types.ts'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'
import {
  CHAT_INPUT_STYLES,
  PANEL_ACTION_BUTTON_BASE_CLASS,
  PANEL_SUBTLE_PRIMARY_BUTTON_CLASS,
  PANEL_TEXT_INPUT_PLACEHOLDER_CLASS,
  PANEL_TEXT_INPUT_SURFACE_CLASS,
  TWITCH_CHAT_STATUS_BUTTON_CLASSES,
} from '../../../constants/ui.constants.ts'

interface ChatInputProps {
  actions?: ReactNode;
  disabled?: boolean;
  onSendMessage: (text: string) => boolean;
}

/**
 * Поле ввода и отправки сообщения в чат Twitch.
 */
export const ChatInput = ({ actions, disabled = false, onSendMessage }: ChatInputProps) => {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isOverflowed, setIsOverflowed] = useState(false)

  const socketContext = useSocketContext()
  const { messages } = useLocale()

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    if (!value.trim()) {
      textarea.style.height = CHAT_INPUT_STYLES.MIN_HEIGHT
      return
    }

    textarea.style.height = 'auto'
    textarea.style.height = `${textarea.scrollHeight}px`
  }, [value])

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    setValue(text)

    const textarea = textareaRef.current
    if (!textarea) return

    if (!text.trim()) {
      setIsOverflowed(false)
      return
    }

    setIsOverflowed(textarea.scrollHeight > CHAT_INPUT_STYLES.MAX_HEIGHT_PX)
  }

  const sendMessage = (): void => {
    const trimmedValue = value.trim()
    if (!trimmedValue) return

    const isSent = onSendMessage(trimmedValue)

    // Неудачная отправка сохраняет текст, чтобы сообщение не потерялось
    if (!isSent) return

    setValue('')
    setIsOverflowed(false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    sendMessage()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey) return

    e.preventDefault()
    sendMessage()
  }

  const currentStatus = socketContext?.chatAccessStatus || TWITCH_CHAT_ACCESS_STATUSES.OFFLINE
  const buttonStatusClass = TWITCH_CHAT_STATUS_BUTTON_CLASSES[currentStatus] || PANEL_SUBTLE_PRIMARY_BUTTON_CLASS

  return (
    <div className="relative z-10 shrink-0 border-t border-base-300/70 px-3 py-3">
      <form className="flex flex-col gap-2 w-full" onSubmit={handleSubmit}>
        <textarea
          className={`textarea textarea-bordered textarea-sm w-full px-3 py-1.5 leading-relaxed
                    focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/15
                    resize-none min-h-9 max-h-32 scrollbar-thin
                    ${PANEL_TEXT_INPUT_SURFACE_CLASS} ${PANEL_TEXT_INPUT_PLACEHOLDER_CLASS}
                    ${isOverflowed ? 'overflow-y-auto' : 'overflow-hidden'}`}
          disabled={disabled}
          maxLength={TWITCH_CHAT_MESSAGE_MAX_LENGTH}
          minLength={TWITCH_CHAT_MESSAGE_MIN_LENGTH}
          name="chat-message"
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? messages.twitchChat.input.unavailable : messages.twitchChat.input.placeholder}
          ref={textareaRef}
          rows={1}
          value={value}
        />

        <div className="flex justify-between items-center w-full">
          {actions}

          <button
            className={`${PANEL_ACTION_BUTTON_BASE_CLASS} btn-square ${buttonStatusClass} disabled:border-base-300/70 disabled:bg-base-100/40 disabled:text-base-content/50 disabled:shadow-none`}
            disabled={disabled || !value.trim()}
            title={messages.twitchChat.input.send}
            type="submit"
          >
            <LuSend className="h-4 w-4 shrink-0" />
          </button>
        </div>

      </form>
    </div>
  )
}
