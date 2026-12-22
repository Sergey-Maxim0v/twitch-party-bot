import { type FC } from 'react'
import { useAuth } from '../../../features/auth/hooks/useAuth.ts'
import { Avatar } from '../../Avatar.tsx'
import { TWITCH_MANUAL_MODE_UI_MESSAGES } from '../../../constants/auth.constants.ts'
import type { ClassNameProps } from '../../../types/common.types.ts'

/**
 * Краткая информация об активном канале и текущем аккаунте.
 */
export const ActiveProfileInfo: FC<ClassNameProps> = ({ className = '' }) => {
  const {
    session,
    isAuthenticated,
    hasSelectedChannel,
    activeChannel,
    activeChannelDisplayName,
    activeChannelAvatar,
    userDisplayName,
    userAvatar,
  } = useAuth()

  const isChannelSelected = isAuthenticated && hasSelectedChannel
  const accountName = userDisplayName || session?.login || TWITCH_MANUAL_MODE_UI_MESSAGES.ACCOUNT_NOT_AUTHENTICATED

  return (
    <div className={`flex items-center gap-1.5 normal-case ${className}`}>
      <span className="flex items-center gap-1.5">
        <span className="text-xs opacity-60 font-medium">канал:</span>
        <span className={`flex items-center gap-1 font-bold max-w-48 truncate ${isChannelSelected ? 'text-primary' : 'text-base-content/60'}`}>
          {isChannelSelected && activeChannelAvatar && (
            <Avatar
              alt={activeChannelDisplayName || 'Аватар канала'}
              ringClassName="ring-primary/20"
              src={activeChannelAvatar}
            />
          )}
          <span className="truncate">
            {isChannelSelected
              ? (activeChannelDisplayName || activeChannel)
              : TWITCH_MANUAL_MODE_UI_MESSAGES.CHANNEL_NOT_SELECTED}
          </span>
        </span>
      </span>

      <span className="opacity-30 mx-0.5">|</span>

      <span className="flex items-center gap-1.5">
        <span className="text-xs opacity-60 font-medium">аккаунт:</span>
        <span className="flex items-center gap-1 font-bold text-base-content max-w-48 truncate">
          {userAvatar && (
            <Avatar alt={accountName} src={userAvatar} />
          )}
          <span className="truncate">{accountName}</span>
        </span>
      </span>
    </div>
  )
}
