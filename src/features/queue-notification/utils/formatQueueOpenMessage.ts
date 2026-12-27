import type { QueueSettings } from '../../queue-settings/types.ts'
import type { Messages } from '../../locale/locales/index.ts'
import { QUEUE_LIST_SEPARATOR } from '../../../constants/queue.constants.ts'
import { fitChatMessage } from '../../../services/twitch/utils/fitChatMessage.ts'
import { formatHiddenMembersCount } from './formatHiddenMembersCount.ts'
import { formatPrefixedMessage } from './formatPrefixedMessage.ts'

interface FormatQueueOpenMessageArgs {
  /** Настройки команд чата. */
  commands: QueueSettings['commands'];
  /** Префикс автоматических сообщений. */
  prefix: QueueSettings['messagePrefix'];
  /** Переводы сообщений бота для текущего языка интерфейса. */
  messages: Messages['queue']['chatMessages'];
}

/**
 * Формирует сообщение об открытии очереди со списком доступных команд.
 */
export const formatQueueOpenMessage = ({
  commands,
  prefix,
  messages,
}: FormatQueueOpenMessageArgs): string => {
  const { commandDescriptions, notifications, commandListTitle } = messages
  const availableCommands = [
    { command: commands.join, description: commandDescriptions.join },
    { command: commands.leave, description: commandDescriptions.leave },
    { command: commands.show, description: commandDescriptions.show },
    { command: commands.start, description: commandDescriptions.start },
    { command: commands.stop, description: commandDescriptions.stop },
    { command: commands.play, description: commandDescriptions.play },
    { command: commands.clear, description: commandDescriptions.clear },
    { command: commands.add, description: commandDescriptions.add },
    { command: commands.delete, description: commandDescriptions.delete },
  ]
    .filter(({ command }) => !command.isModeratorOnly)
    .map(({ command, description }) => `${command.name} ${description}`)

  const baseMessage = formatPrefixedMessage(notifications.queueOpened, prefix)

  if (availableCommands.length === 0) return baseMessage

  const head = `${baseMessage} ${commandListTitle}`

  return fitChatMessage({
    build: ([visible]) => {
      if (visible === 0) return `${head}${formatHiddenMembersCount(availableCommands.length)}.`

      const hidden = availableCommands.length - visible

      return `${head} ${availableCommands.slice(0, visible).join(QUEUE_LIST_SEPARATOR)}${formatHiddenMembersCount(hidden)}.`
    },
    counts: [availableCommands.length],
    minVisible: [0],
  })
}
