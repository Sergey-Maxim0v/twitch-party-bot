import { formatMember } from './formatMember.ts'
import { formatNotificationPart } from './formatNotificationPart.ts'
import { formatPrefixedMessage } from './formatPrefixedMessage.ts'
import type { TwitchNotificationState } from '../types.ts'
import type { QueueSettings } from '../../queue-settings/types.ts'
import { QUEUE_CHAT_MESSAGE_SEPARATOR } from '../../../constants/queue.constants.ts'
import type { Messages } from '../../locale/locales/index.ts'
import { fitChatMessage } from '../../../services/twitch/utils/fitChatMessage.ts'

interface FormatNotificationMessageArgs extends Pick<QueueSettings, 'marks'> {
  /** Буфер накопленных событий очереди. */
  state: TwitchNotificationState;
  /** Разрешения на отправку уведомлений по типам событий. */
  permissions: QueueSettings['chatNotificationPermissions'];
  /** Префикс автоматических сообщений. */
  prefix: QueueSettings['messagePrefix'];
  /** Переводы сообщений бота для текущего языка интерфейса. */
  messages: Messages['queue']['chatMessages'];
}

/**
 * Форматирует пакет накопившихся изменений очереди в одну компактную строку.
 */
export const formatNotificationMessage = ({
  state,
  permissions,
  marks,
  prefix,
  messages,
}: FormatNotificationMessageArgs): string => {
  const { notificationPartTitles } = messages
  const { joined, waiting, deleted, movedToActive, movedToWaiting, denied } = state
  const { onMemberAdd, onMemberRemove, onMemberMove } = permissions

  const groups = [
    {
      title: notificationPartTitles.joined,
      members: Array.from(joined).map(nick => formatMember({ mark: marks.active, nickname: nick })),
      enabled: onMemberAdd,
    },
    {
      title: notificationPartTitles.waiting,
      members: Array.from(waiting).map(nick => formatMember({ mark: marks.waiting, nickname: nick })),
      enabled: onMemberAdd,
    },
    {
      title: notificationPartTitles.deleted,
      members: Array.from(deleted).map(nick => formatMember({ mark: marks.removed, nickname: nick })),
      enabled: onMemberRemove,
    },
    {
      title: notificationPartTitles.movedToActive,
      members: Array.from(movedToActive).map(nick => formatMember({ mark: marks.active, nickname: nick })),
      enabled: onMemberMove,
    },
    {
      title: notificationPartTitles.movedToWaiting,
      members: Array.from(movedToWaiting).map(nick => formatMember({ mark: marks.waiting, nickname: nick })),
      enabled: onMemberMove,
    },
    {
      title: notificationPartTitles.denied,
      members: Array.from(denied).map(nick => formatMember({ mark: marks.removed, nickname: nick })),
      enabled: onMemberAdd,
    },
  ]

  if (!groups.some(group => group.enabled && group.members.length > 0)) {
    return ''
  }

  return fitChatMessage({
    build: visibleCounts => {
      const parts = groups
        .map((group, index) => group.enabled
          ? formatNotificationPart({ title: group.title, members: group.members, limit: visibleCounts[index] })
          : '')
        .filter(part => part.length > 0)

      if (parts.length === 0) return ''

      const body = parts.join(QUEUE_CHAT_MESSAGE_SEPARATOR)

      return formatPrefixedMessage(body, prefix)
    },
    counts: groups.map(group => group.enabled ? group.members.length : 0),
    minVisible: groups.map((_, index) => index === 0 ? 1 : 0),
  })
}
