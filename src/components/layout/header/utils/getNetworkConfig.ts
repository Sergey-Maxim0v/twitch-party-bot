import { SOCKET_CONNECTION_STATUSES, type ConnectionStatus } from '../../../../services/socket/types.ts'
import { STATUS_BADGE_TYPES } from '../../../../constants/ui.constants.ts'
import type { Messages } from '../../../../features/locale/locales/index.ts'
import type { StatusConfig } from '../types'

/**
 * Собирает описание индикатора "Соединение" по состоянию WebSocket-соединения.
 *
 * @param connectionStatus - Текущее состояние соединения с сервером.
 * @param statusMessages - Словарь текстов статусов текущего языка.
 * @returns Текст статуса, тип окраски индикатора и подсказку для него.
 */
export const getNetworkConfig = (
  connectionStatus: ConnectionStatus,
  statusMessages: Messages['status'],
): StatusConfig => {
  switch (connectionStatus) {
    case SOCKET_CONNECTION_STATUSES.CONNECTED:
      return {
        statusText: statusMessages.connected,
        badgeType: STATUS_BADGE_TYPES.SUCCESS,
        tooltipText: statusMessages.network.connected,
      }
    case SOCKET_CONNECTION_STATUSES.CONNECTING:
      return {
        statusText: statusMessages.connecting,
        badgeType: STATUS_BADGE_TYPES.WARNING,
        tooltipText: statusMessages.network.connecting,
      }
    case SOCKET_CONNECTION_STATUSES.FAILED:
      return {
        statusText: statusMessages.failed,
        badgeType: STATUS_BADGE_TYPES.ERROR,
        tooltipText: statusMessages.network.failed,
      }
    case SOCKET_CONNECTION_STATUSES.DISCONNECTED:
    default:
      return {
        statusText: statusMessages.disconnected,
        badgeType: STATUS_BADGE_TYPES.ERROR,
        tooltipText: statusMessages.network.disconnected,
      }
  }
}
