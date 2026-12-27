import { TWITCH_ROOM_STATE_TAGS } from '../../../constants/twitch.constants.ts'
import { parseRoomStateRestrictions } from '../../../services/twitch/utils/roomState.ts'
import type { Messages } from '../../locale/locales/index.ts'
import type { ChannelRestriction } from '../types'

/**
 * Порядок вывода ограничений доступа к чату в интерфейсе.
 */
const RESTRICTION_ORDER = [
  TWITCH_ROOM_STATE_TAGS.SUBS_ONLY,
  TWITCH_ROOM_STATE_TAGS.EMOTE_ONLY,
  TWITCH_ROOM_STATE_TAGS.FOLLOWERS_ONLY,
  TWITCH_ROOM_STATE_TAGS.SLOW,
  TWITCH_ROOM_STATE_TAGS.R9K,
] as const

/**
 * Собирает список активных ограничений доступа к чату из накопленных тегов ROOMSTATE.
 *
 * @param roomTags - Накопленные теги состояния комнаты.
 * @returns Список активных ограничений в порядке вывода.
 */
export const parseChannelRestrictions = (
  roomTags: Record<string, string>,
  messages: Messages['twitchChat']['roomState'],
): ChannelRestriction[] => {
  const restrictions = parseRoomStateRestrictions(roomTags, messages)

  return RESTRICTION_ORDER.flatMap(tag => {
    const restriction = restrictions[tag]

    if (!restriction?.isActive) return []

    return [{
      tag,
      title: tag,
      description: restriction.description,
      ...(tag === TWITCH_ROOM_STATE_TAGS.SLOW ? { duration: Number.parseInt(roomTags[tag] ?? '', 10) || 0 } : {}),
    }]
  })
}
