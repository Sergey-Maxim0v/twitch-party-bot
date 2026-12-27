import { type FC } from 'react'
import { LuTwitch } from 'react-icons/lu'
import { ChatInput } from './ChatInput.tsx'
import { ChatList } from './ChatList.tsx'
import { ChatSettings } from './ChatSettings.tsx'
import { useLocalStorage } from '../../../hooks/useLocalStorage.ts'
import { TWITCH_CHAT_STORAGE_KEYS } from '../../../constants/storage.constants.ts'
import { useAuth } from '../../../features/auth/hooks/useAuth.ts'
import { MANUAL_MODE_CARD_CLASS } from '../../../constants/ui.constants.ts'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'
import { useTwitchChat } from '../hooks/useTwitchChat.ts'
import { useTwitchEmoteDictionary } from '../hooks/useTwitchEmoteDictionary.ts'

/**
 * Компонент чата Twitch: история сообщений, настройки и поле ввода.
 */
export const TwitchChat: FC = () => {
  const [useColoredNames, setUseColoredNames] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.COLORED_NAMES, true)
  const [showEmotes, setShowEmotes] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.SHOW_EMOTES, true)
  const [highlightRoles, setHighlightRoles] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.HIGHLIGHT_ROLES, true)
  const [isShowDeletedMessages, setIsShowDeletedMessages] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.SHOW_MODERATION_LOGS, true)
  const [showSystemNotifications, setShowSystemNotifications] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.SHOW_SYSTEM_NOTIFICATIONS, true)
  const [highlightPointsMessages, setHighlightPointsMessages] = useLocalStorage<boolean>(TWITCH_CHAT_STORAGE_KEYS.HIGHLIGHT_MESSAGES, true)

  const { isAuthenticated, hasSelectedChannel, login, openChannelModal } = useAuth()
  const { messages: localeMessages } = useLocale()
  const { messages, sendChatMessage } = useTwitchChat()
  const emoteDictionary = useTwitchEmoteDictionary()

  const isChatAvailable = isAuthenticated && hasSelectedChannel

  return (
    <>
      {isChatAvailable ? (
        <ChatList
          emoteDictionary={emoteDictionary}
          highlightPointsMessages={highlightPointsMessages}
          highlightRoles={highlightRoles}
          isShowDeletedMessages={isShowDeletedMessages}
          messages={messages}
          showEmotes={showEmotes}
          showSystemNotifications={showSystemNotifications}
          useColoredNames={useColoredNames}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center p-4">
          <div className={MANUAL_MODE_CARD_CLASS} role="status">
            <LuTwitch className="text-2xl text-primary shrink-0" />
            <span className="text-sm">
              {localeMessages.twitchChat.manualWelcome}
            </span>
            <button
              className="btn btn-primary btn-sm flex items-center gap-2"
              onClick={isAuthenticated ? openChannelModal : login}
              type="button"
            >
              <LuTwitch className="text-base" />
              <span>
                {isAuthenticated
                  ? localeMessages.channel.select
                  : localeMessages.auth.login.action}
              </span>
            </button>
          </div>
        </div>
      )}

      <ChatInput
        actions={
          <ChatSettings
            highlightPointsMessages={highlightPointsMessages}
            highlightRoles={highlightRoles}
            isShowDeletedMessages={isShowDeletedMessages}
            setHighlightPointsMessages={setHighlightPointsMessages}
            setHighlightRoles={setHighlightRoles}
            setIsShowDeletedMessages={setIsShowDeletedMessages}
            setShowEmotes={setShowEmotes}
            setShowSystemNotifications={setShowSystemNotifications}
            setUseColoredNames={setUseColoredNames}
            showEmotes={showEmotes}
            showSystemNotifications={showSystemNotifications}
            useColoredNames={useColoredNames}
          />
        }
        disabled={!isChatAvailable}
        onSendMessage={sendChatMessage}
      />
    </>
  )
}
