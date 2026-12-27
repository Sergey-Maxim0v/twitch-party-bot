import { type FC } from 'react'
import { useAuth } from '../../../features/auth/hooks/useAuth.ts'
import { Avatar } from '../../Avatar.tsx'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'
import type { ClassNameProps } from '../../../types/common.types.ts'

/**
 * Краткая информация об активном канале и текущем аккаунте.
 */
export const ActiveProfileInfo: FC<ClassNameProps> = ({ className = '' }) => {
  const { messages } = useLocale()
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
  const accountName = userDisplayName || session?.login || messages.auth.manualMode.accountNotAuthenticated

  return (
    <div className={`flex items-center gap-1.5 normal-case ${className}`}>
      <span className="flex items-center gap-1.5">
        <span className="text-xs opacity-60 font-medium">{messages.header.channel}</span>
        <span className={`flex items-center gap-1 font-bold max-w-48 truncate ${isChannelSelected ? 'text-primary' : 'text-base-content/60'}`}>
          {isChannelSelected && activeChannelAvatar && (
            <Avatar
              alt={activeChannelDisplayName || messages.header.channelAvatarAlt}
              ringClassName="ring-primary/20"
              src={activeChannelAvatar}
            />
          )}
          <span className="truncate">
            {isChannelSelected
              ? (activeChannelDisplayName || activeChannel)
              : messages.auth.manualMode.channelNotSelected}
          </span>
        </span>
      </span>

      <span className="opacity-30 mx-0.5">|</span>

      <span className="flex items-center gap-1.5">
        <span className="text-xs opacity-60 font-medium">{messages.header.account}</span>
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
