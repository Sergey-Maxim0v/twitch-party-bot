import { type FC } from 'react'
import { LuSettings } from 'react-icons/lu'
import { ChatSettingsToggle } from './ChatSettingsToggle.tsx'
import type { ChatDisplayOptions } from '../types.ts'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'

type ChatSettingsProps = ChatDisplayOptions & {
  setUseColoredNames: (value: boolean) => void;
  setHighlightRoles: (value: boolean) => void;
  setIsShowDeletedMessages: (value: boolean) => void;
  setShowSystemNotifications: (value: boolean) => void;
  setHighlightPointsMessages: (value: boolean) => void;
  setShowEmotes: (value: boolean) => void;
}

/**
 * Выпадающая панель настроек отображения чата.
 */
export const ChatSettings: FC<ChatSettingsProps> = ({
  useColoredNames,
  setUseColoredNames,
  highlightRoles,
  setHighlightRoles,
  setIsShowDeletedMessages,
  isShowDeletedMessages,
  showSystemNotifications,
  setShowSystemNotifications,
  highlightPointsMessages,
  setHighlightPointsMessages,
  showEmotes,
  setShowEmotes,
}) => {
  const { messages } = useLocale()
  const labels = messages.twitchChat.settings

  return (
    <div className="dropdown dropdown-top group">
      <button
        aria-label={labels.ariaLabel}
        className="btn btn-ghost btn-sm btn-square rounded-xl border border-base-300/70 bg-base-100/40 text-base-content/70"
        tabIndex={0}
      >
        <LuSettings className="w-5 h-5 text-base-content/70" />
      </button>
      <div
        className="dropdown-content pointer-events-none group-focus-within:pointer-events-auto
                z-50 p-4 shadow-2xl bg-base-100 border border-base-300 rounded-box w-72 mb-2
                flex flex-col gap-3 overflow-hidden box-border"
        tabIndex={0}
      >
        <div className="text-xs font-bold uppercase tracking-wider
                    text-base-content/50 w-full select-none"
        >
          {labels.title}
        </div>

        <div className="w-full flex flex-col gap-3">
          <ChatSettingsToggle
            checked={useColoredNames}
            label={labels.coloredNames}
            onChange={setUseColoredNames}
          />

          <ChatSettingsToggle
            checked={showEmotes}
            label={labels.emotes}
            onChange={setShowEmotes}
          />

          <ChatSettingsToggle
            checked={highlightRoles}
            label={labels.highlightRoles}
            onChange={setHighlightRoles}
          />

          <ChatSettingsToggle
            checked={highlightPointsMessages}
            label={labels.highlightPoints}
            onChange={setHighlightPointsMessages}
          />

          <ChatSettingsToggle
            checked={isShowDeletedMessages}
            label={labels.deletedMessages}
            onChange={setIsShowDeletedMessages}
          />

          <ChatSettingsToggle
            checked={showSystemNotifications}
            label={labels.systemMessages}
            onChange={setShowSystemNotifications}
          />
        </div>
      </div>
    </div>
  )
}
