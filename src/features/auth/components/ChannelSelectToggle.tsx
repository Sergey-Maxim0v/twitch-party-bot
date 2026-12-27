import { type FC } from 'react'
import { LuPlus, LuRefreshCw, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../hooks/useAuth.ts'
import { Avatar } from '../../../components/Avatar.tsx'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import {
  HEADER_MENU_ITEM_BADGE_CLASS,
  HEADER_MENU_ITEM_CHANNEL_CLASS,
} from '../../../constants/header-menu.constants.ts'

/**
 * Кнопка-переключатель активного канала чата.
 * Открывает модальное окно выбора канала.
 */
export const ChannelSelectToggle: FC = () => {
  const { messages } = useLocale()
  const {
    activeChannel,
    hasSelectedChannel,
    activeChannelDisplayName,
    activeChannelAvatar,
    openChannelModal,
  } = useAuth()

  return (
    <div
      className={HEADER_MENU_ITEM_CHANNEL_CLASS}
      onClick={openChannelModal}
      role="button"
    >
      <div className="flex items-center gap-2 text-sm min-w-0 flex-1 w-0">
        <LuTwitch className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium shrink-0">{messages.header.channel}</span>

        <div className="flex items-center gap-1.5 min-w-0 truncate">
          {hasSelectedChannel ? (
            <>
              {activeChannelAvatar && (
                <Avatar
                  alt={activeChannelDisplayName || messages.header.channelAvatarAlt}
                  ringClassName="ring-primary/20"
                  src={activeChannelAvatar}
                />
              )}
              <span className="font-bold text-primary truncate">
                {activeChannelDisplayName || activeChannel}
              </span>
            </>
          ) : (
            <span className="font-bold text-base-content/60 truncate">
              {messages.auth.manualMode.channelNotSelected}
            </span>
          )}
        </div>
      </div>

      <span className={HEADER_MENU_ITEM_BADGE_CLASS}>
        {hasSelectedChannel ? (
          <LuRefreshCw className="text-[10px] animate-pulse" />
        ) : (
          <LuPlus className="text-[10px]" />
        )}
        <span>{hasSelectedChannel ? messages.channel.change : messages.channel.select}</span>
      </span>
    </div>
  )
}
