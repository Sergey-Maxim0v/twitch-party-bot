import { type FC } from 'react'
import { useSocketContext } from '../../../services/socket/hooks/useSocketContext.ts'
import { SOCKET_CONNECTION_STATUSES, SOCKET_FAILURE_REASONS } from '../../../services/socket/types.ts'
import { RECONNECT_BUTTON_CLASS } from '../../../constants/ui.constants.ts'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'
import { StatusIndicator } from './StatusIndicator.tsx'
import { getNetworkConfig } from './utils/getNetworkConfig.ts'
import { getChatConfig } from './utils/getChatConfig.ts'
import type { ClassNameProps } from '../../../types/common.types.ts'

/**
 * Индикаторы состояния сетевого соединения и доступа к чату.
 */
export const ConnectionStatusPanel: FC<ClassNameProps> = ({ className = '' }) => {
  const { connectionStatus, chatAccessStatus, getClient, reconnect } = useSocketContext()
  const { messages } = useLocale()

  const network = getNetworkConfig(connectionStatus, messages.status)
  const chat = getChatConfig(chatAccessStatus, messages.status)
  const isLimitReached = connectionStatus === SOCKET_CONNECTION_STATUSES.FAILED
    && getClient().failureReason === SOCKET_FAILURE_REASONS.LIMIT

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <StatusIndicator
        badgeType={network.badgeType}
        label={messages.header.network}
        statusText={network.statusText}
        tooltipText={network.tooltipText}
      />

      <StatusIndicator
        badgeType={chat.badgeType}
        label={messages.header.chat}
        statusText={chat.statusText}
        tooltipText={chat.tooltipText}
      />

      {isLimitReached && (
        <button
          className={RECONNECT_BUTTON_CLASS}
          onClick={reconnect}
        >
          {messages.status.reconnect}
        </button>
      )}
    </div>
  )
}
