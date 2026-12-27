import { TWITCH_CHAT_ACCESS_STATUSES, type ChatAccessStatus } from '../../../../services/socket/types.ts'
import { STATUS_BADGE_TYPES } from '../../../../constants/ui.constants.ts'
import type { Messages } from '../../../../features/locale/locales/index.ts'
import type { StatusConfig } from '../types'

/**
 * Собирает описание индикатора "Доступность чата" по текущему уровню прав аккаунта.
 *
 * @param chatAccessStatus - Текущий статус доступа аккаунта к чату.
 * @param statusMessages - Словарь текстов статусов текущего языка.
 * @returns Текст статуса, тип окраски индикатора и подсказку для него.
 */
export const getChatConfig = (
  chatAccessStatus: ChatAccessStatus,
  statusMessages: Messages['status'],
): StatusConfig => {
  switch (chatAccessStatus) {
    case TWITCH_CHAT_ACCESS_STATUSES.CONNECTED:
      return {
        statusText: statusMessages.connected,
        badgeType: STATUS_BADGE_TYPES.SUCCESS,
        tooltipText: statusMessages.chat.connected,
      }
    case TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED:
      return {
        statusText: statusMessages.restricted,
        badgeType: STATUS_BADGE_TYPES.WARNING,
        tooltipText: statusMessages.chat.restricted,
      }
    case TWITCH_CHAT_ACCESS_STATUSES.BANNED:
      return {
        statusText: statusMessages.banned,
        badgeType: STATUS_BADGE_TYPES.ERROR,
        tooltipText: statusMessages.chat.banned,
      }
    case TWITCH_CHAT_ACCESS_STATUSES.OFFLINE:
    default:
      return {
        statusText: statusMessages.offline,
        badgeType: STATUS_BADGE_TYPES.NEUTRAL,
        tooltipText: statusMessages.chat.offline,
      }
  }
}
