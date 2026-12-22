import { type FC } from 'react'
import { LuPlus, LuRefreshCw, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../hooks/useAuth.ts'
import { Avatar } from '../../../components/Avatar.tsx'
import { TWITCH_MANUAL_MODE_UI_MESSAGES } from '../../../constants/auth.constants.ts'

/**
 * Кнопка-переключатель активного канала чата.
 * Открывает модальное окно выбора канала.
 */
export const ChannelSelectToggle: FC = () => {
  const {
    activeChannel,
    hasSelectedChannel,
    activeChannelDisplayName,
    activeChannelAvatar,
    openChannelModal,
  } = useAuth()

  return (
    <div
      className="flex items-center justify-between px-3 py-2.5
            hover:bg-base-100 active:bg-primary active:text-primary-content
            rounded-lg transition-colors select-none"
      onClick={openChannelModal}
      role="button"
    >
      <div className="flex items-center gap-2 text-sm min-w-0 flex-1 w-0">
        <LuTwitch className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium shrink-0">канал:</span>

        <div className="flex items-center gap-1.5 min-w-0 truncate">
          {hasSelectedChannel ? (
            <>
              {activeChannelAvatar && (
                <Avatar
                  alt={activeChannelDisplayName || 'Аватар канала'}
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
              {TWITCH_MANUAL_MODE_UI_MESSAGES.CHANNEL_NOT_SELECTED}
            </span>
          )}
        </div>
      </div>

      <span
        className="badge badge-sm font-medium opacity-70 flex items-center gap-1 text-xs shrink-0"
      >
        {hasSelectedChannel ? (
          <LuRefreshCw className="text-[10px] animate-pulse" />
        ) : (
          <LuPlus className="text-[10px]" />
        )}
        <span>{hasSelectedChannel ? 'Сменить' : TWITCH_MANUAL_MODE_UI_MESSAGES.SELECT_CHANNEL}</span>
      </span>
    </div>
  )
}
