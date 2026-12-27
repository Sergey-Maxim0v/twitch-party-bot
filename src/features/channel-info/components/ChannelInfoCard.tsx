import { type FC } from 'react'
import { LuGem, LuHeart, LuSword, LuTwitch } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { Avatar } from '../../../components/Avatar.tsx'
import { useAuth } from '../../auth/hooks/useAuth.ts'
import { useChannelInfo } from '../hooks/useChannelInfo.ts'
import type { ChannelRoles } from '../types'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { TWITCH_ROOM_STATE_TAGS } from '../../../constants/twitch.constants.ts'

interface RoleBadgeConfig {
  /** Ключ роли в наборе ролей аккаунта. */
  key: keyof ChannelRoles;
  /** Иконка роли. */
  icon: IconType;
  /** CSS-классы бейджа в стиле DaisyUI. */
  className: string;
}

/**
 * Оформление бейджей ролей аккаунта в канале.
 */
const ROLE_BADGES: RoleBadgeConfig[] = [
  { key: 'isBroadcaster', icon: LuTwitch, className: 'badge-error badge-soft' },
  { key: 'isModerator', icon: LuSword, className: 'badge-success badge-soft' },
  { key: 'isVip', icon: LuGem, className: 'badge-info badge-soft' },
  { key: 'isSubscriber', icon: LuHeart, className: 'badge-secondary badge-soft' },
]

const RESTRICTION_TRANSLATION_KEYS = {
  [TWITCH_ROOM_STATE_TAGS.SUBS_ONLY]: 'subscribers',
  [TWITCH_ROOM_STATE_TAGS.EMOTE_ONLY]: 'emotes',
  [TWITCH_ROOM_STATE_TAGS.FOLLOWERS_ONLY]: 'followers',
  [TWITCH_ROOM_STATE_TAGS.SLOW]: 'slow',
  [TWITCH_ROOM_STATE_TAGS.R9K]: 'unique',
} as const

/**
 * Карточка со сведениями о текущем канале: название, роли аккаунта и ограничения чата.
 */
export const ChannelInfoCard: FC = () => {
  const { activeChannelAvatar, activeChannelDisplayName } = useAuth()
  const { messages } = useLocale()
  const { channel, hasRolesData, isConnected, restrictions, roles } = useChannelInfo()

  const activeRoles = ROLE_BADGES.filter(role => roles[role.key])
  const channelName = activeChannelDisplayName || channel || ''
  const isChannelActive = isConnected && !!channel
  const isRolesPending = !hasRolesData
  const isGuest = hasRolesData && activeRoles.length === 0
  const hasNoRestrictions = restrictions.length === 0
  const getRestrictionKey = (tag: string) => (
    RESTRICTION_TRANSLATION_KEYS[tag as keyof typeof RESTRICTION_TRANSLATION_KEYS]
  )
  const getRestrictionTitle = (tag: string, fallback: string) => {
    const key = getRestrictionKey(tag)
    return key ? messages.channelInfo.restrictions.item[key] : fallback
  }
  const getRestrictionDescription = (restriction: typeof restrictions[number]) => {
    const key = getRestrictionKey(restriction.tag)
    if (!key) return restriction.description
    if (key === 'slow') {
      return restriction.duration
        ? messages.channelInfo.restrictions.description.slow(restriction.duration)
        : messages.channelInfo.restrictions.description.slowDisabled
    }

    return messages.channelInfo.restrictions.description[key]
  }

  return (
    <div className="card card-sm bg-base-200/60 border border-base-300/70 w-full">
      <div className="card-body p-4 gap-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="card-title text-sm font-bold">{messages.channelInfo.title}</h4>
          <span className={`badge badge-sm ${isConnected ? 'badge-success badge-soft' : 'badge-ghost'}`}>
            {isConnected ? messages.channelInfo.connected : messages.channelInfo.disconnected}
          </span>
        </div>

        {!isChannelActive && (
          <p className="text-sm text-base-content/60">
            {messages.channelInfo.notConnectedHint}
          </p>
        )}

        {isChannelActive && (
          <>
            <div className="flex items-center gap-2 min-w-0">
              {activeChannelAvatar && (
                <Avatar
                  alt={channelName || messages.channelInfo.avatarAlt}
                  ringClassName="ring-primary/20"
                  src={activeChannelAvatar}
                />
              )}
              <span className="font-bold text-base-content truncate">{channelName}</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-base-content/50">
                {messages.channelInfo.roles}
              </span>

              <div className="flex flex-wrap gap-1">
                {isRolesPending && (
                  <span className="text-xs text-base-content/50">{messages.channelInfo.rolesPending}</span>
                )}

                {isGuest && (
                  <span className="badge badge-sm badge-ghost badge-soft">{messages.channelInfo.guest}</span>
                )}

                {activeRoles.map(role => (
                  <span className={`badge badge-sm ${role.className} gap-1`} key={role.key}>
                    <role.icon className="w-3.5 h-3.5" />
                    {messages.channelInfo.restrictions.role[role.key]}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-base-content/50">
                {messages.channelInfo.restrictions.title}
              </span>

              <div className="flex flex-wrap gap-1">
                {hasNoRestrictions && (
                  <span className="badge badge-sm badge-ghost badge-soft">{messages.channelInfo.restrictions.none}</span>
                )}

                {restrictions.map(restriction => (
                  <span
                    className="badge badge-sm badge-warning badge-soft tooltip"
                    data-tip={getRestrictionDescription(restriction)}
                    key={restriction.tag}
                  >
                    {getRestrictionTitle(restriction.tag, restriction.title)}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
