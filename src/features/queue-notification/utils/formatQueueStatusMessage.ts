import { QUEUE_CHAT_MESSAGE_SEPARATOR, QUEUE_LIST_SEPARATOR } from '../../../constants/queue.constants.ts'
import type { Messages } from '../../locale/locales/index.ts'
import { fitChatMessage } from '../../../services/twitch/utils/fitChatMessage.ts'
import { formatHiddenMembersCount } from './formatHiddenMembersCount.ts'
import { formatMember } from './formatMember.ts'
import { formatPrefixedMessage } from './formatPrefixedMessage.ts'
import type { QueueSettings } from '../../queue-settings/types.ts'
import { isUnlimitedQueueSize } from '../../queue/utils/isUnlimitedQueueSize.ts'

export interface FormatQueueStatusMessageArgs extends Pick<QueueSettings, 'maxQueueSize' | 'marks'> {
  /** Ники активной очереди. */
  activeUsernames: string[];
  /** Ники ожидающей очереди. */
  waitingUsernames: string[];
  /** Префикс автоматических сообщений. */
  prefix?: string;
  /** Заголовок перед составом очереди. */
  header?: string;
  /** Разделитель между заголовком и составом. */
  separator?: string;
  /** Переводы сообщений бота для текущего языка интерфейса. */
  messages: Messages['queue']['chatMessages'];
}

/**
 * Формирует сообщение о составе очереди, скрывая участников при нехватке места.
 */
export const formatQueueStatusMessage = ({
  activeUsernames,
  waitingUsernames,
  maxQueueSize,
  marks,
  prefix = '',
  header = '',
  separator = ' ',
  messages,
}: FormatQueueStatusMessageArgs): string => {
  const { statusLabels } = messages
  const activeMembers = activeUsernames.map(nick => formatMember({ mark: marks.active, nickname: nick }))
  const waitingMembers = waitingUsernames.map(nick => formatMember({ mark: marks.waiting, nickname: nick }))
  const head = header ? formatPrefixedMessage(header, prefix) : prefix
  const headWithSeparator = head ? `${head}${separator}` : ''
  let counter = `(${activeMembers.length}/${maxQueueSize})`
  if (isUnlimitedQueueSize(maxQueueSize)) {
    counter = `(${activeMembers.length})`
  }

  return fitChatMessage({
    build: ([visibleActive, visibleWaiting]) => {
      const parts: string[] = []

      if (visibleActive > 0) {
        const hidden = activeMembers.length - visibleActive
        parts.push(`${statusLabels.active} ${activeMembers.slice(0, visibleActive).join(QUEUE_LIST_SEPARATOR)}${formatHiddenMembersCount(hidden)}`)
      }

      if (visibleWaiting > 0) {
        const hidden = waitingMembers.length - visibleWaiting
        parts.push(`${statusLabels.waiting} ${waitingMembers.slice(0, visibleWaiting).join(QUEUE_LIST_SEPARATOR)}${formatHiddenMembersCount(hidden)}`)
      } else if (waitingMembers.length > 0 && visibleActive === activeMembers.length) {
        parts.push(`${statusLabels.waiting}${formatHiddenMembersCount(waitingMembers.length)}`)
      }

      let core = `${counter} ${statusLabels.empty}`
      if (parts.length > 0) {
        core = `${counter} ${parts.join(QUEUE_CHAT_MESSAGE_SEPARATOR)}`
      }

      return `${headWithSeparator}${core}`
    },
    counts: [activeMembers.length, waitingMembers.length],
    minVisible: [1, 0],
  })
}
