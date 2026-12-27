import { useCallback, useEffect, useRef } from 'react'
import { useSocketContext } from '../../../services/socket/hooks/useSocketContext.ts'
import { useAppLogs } from './useAppLogs.ts'
import { APP_LOG_STATUSES, APP_LOG_SOURCES, type AppLogItem } from '../types.ts'
import { TWITCH_AUTH_STAGES } from '../../../constants/auth.constants.ts'
import {
  SOCKET_CONNECTION_STATUSES,
  SOCKET_FAILURE_REASONS,
  SOCKET_RECONNECT_MAX_ATTEMPTS,
  TWITCH_CHAT_ACCESS_STATUSES,
  type ChatAccessStatus,
  type ConnectionStatus,
  type SocketFailureReason,
} from '../../../services/socket/types.ts'
import { useAuth } from '../../auth/hooks/useAuth.ts'
import { useActorUsername } from '../../auth/hooks/useActorUsername.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import type { Messages } from '../../locale/locales/index.ts'

/** Запись журнала о системном событии. */
type SystemLogEntry = Pick<AppLogItem, 'message' | 'status'>

/** Состояние соединения, о котором формируется запись журнала. */
interface ConnectionLogContext {
  messages: Messages;
  status: ConnectionStatus;
  channel: string | null;
  reconnectAttempts: number | null;
  failureReason: SocketFailureReason | null;
  isIntentionallyDisconnected: boolean;
}

/**
 * Формирует запись журнала о состоянии соединения с Twitch.
 *
 * @returns Запись журнала или `null`, если для статуса нет сообщения.
 */
const getConnectionLogEntry = ({
  messages,
  status,
  channel,
  reconnectAttempts,
  failureReason,
  isIntentionallyDisconnected,
}: ConnectionLogContext): SystemLogEntry | null => {
  const targetChannel = channel ? `@${channel}` : 'Twitch'

  if (status === SOCKET_CONNECTION_STATUSES.CONNECTING) {
    const attempts = reconnectAttempts ?? 0

    return {
      message: attempts > 0
        ? messages.appLogs.events.retrying(targetChannel, attempts)
        : messages.appLogs.events.connecting(targetChannel),
      status: APP_LOG_STATUSES.SUCCESS,
    }
  }

  if (status === SOCKET_CONNECTION_STATUSES.CONNECTED) {
    return {
      message: messages.appLogs.events.connected(targetChannel),
      status: APP_LOG_STATUSES.SUCCESS,
    }
  }

  if (status === SOCKET_CONNECTION_STATUSES.FAILED) {
    const attempts = reconnectAttempts ?? SOCKET_RECONNECT_MAX_ATTEMPTS

    return {
      message: failureReason === SOCKET_FAILURE_REASONS.AUTH
        ? messages.socket.logs.authFailure
        : messages.socket.logs.attemptsLimit(attempts),
      status: APP_LOG_STATUSES.ERROR,
    }
  }

  if (status === SOCKET_CONNECTION_STATUSES.DISCONNECTED) {
    return {
      message: isIntentionallyDisconnected
        ? messages.appLogs.events.disconnectedByUser(targetChannel)
        : messages.appLogs.events.connectionLost,
      status: APP_LOG_STATUSES.ERROR,
    }
  }

  return null
}

/**
 * Формирует запись журнала о доступе к чату Twitch.
 *
 * @returns Запись журнала или `null`, если для статуса нет сообщения.
 */
const getChatAccessLogEntry = (status: ChatAccessStatus, channel: string | null, messages: Messages): SystemLogEntry | null => {
  const targetChannel = channel ? `@${channel}` : 'Twitch'

  if (status === TWITCH_CHAT_ACCESS_STATUSES.CONNECTED) {
    return {
      message: messages.appLogs.events.chatConnected(targetChannel),
      status: APP_LOG_STATUSES.SUCCESS,
    }
  }

  if (status === TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED) {
    return {
      message: messages.appLogs.events.chatRestricted(targetChannel),
      status: APP_LOG_STATUSES.SUCCESS,
    }
  }

  if (status === TWITCH_CHAT_ACCESS_STATUSES.BANNED) {
    return {
      message: messages.appLogs.events.chatBanned(targetChannel),
      status: APP_LOG_STATUSES.ERROR,
    }
  }

  return null
}

/**
 * Изолированный хук-наблюдатель для автоматического логирования
 * глобальных системных событий (авторизация, сеть, права чата).
 */
export const useAppLogsObserver = (): void => {
  const { connectionStatus, chatAccessStatus, getClient } = useSocketContext()
  const { session, userDisplayName, isAuthenticated, isLoading, authStage } = useAuth()
  const actorUsername = useActorUsername()
  const { messages } = useLocale()
  const { pushLog } = useAppLogs()

  const lastStatusRef = useRef(connectionStatus)
  const lastChatAccessRef = useRef(chatAccessStatus)
  const lastUserRef = useRef<string | null>(null)
  const isStartupLoggedRef = useRef(false)
  const wasAuthenticatedRef = useRef(false)

  const logSystemEvent = useCallback((entry: SystemLogEntry | null): void => {
    if (!entry) return

    pushLog({
      message: entry.message,
      status: entry.status,
      source: APP_LOG_SOURCES.APPLICATION,
      actorUsername,
    })
  }, [pushLog, actorUsername])

  // Приветствие описывает офлайн-режим, поэтому показываем его только
  // после завершения инициализации авторизации и если сессии не было.
  useEffect(() => {
    if (isAuthenticated) {
      wasAuthenticatedRef.current = true
      return
    }

    if (isLoading || authStage !== TWITCH_AUTH_STAGES.IDLE || wasAuthenticatedRef.current || isStartupLoggedRef.current) return
    isStartupLoggedRef.current = true

    pushLog({
      message: messages.appLogs.welcome,
      status: APP_LOG_STATUSES.INFO,
      source: APP_LOG_SOURCES.APPLICATION,
      actorUsername: messages.appLogs.systemActor,
    })
  }, [isAuthenticated, isLoading, authStage, pushLog, messages])

  useEffect(() => {
    const login = session?.login

    // Выход из аккаунта сбрасывает отметку, чтобы следующий вход снова дал запись.
    if (!login) {
      lastUserRef.current = null
      return
    }

    if (login === lastUserRef.current) return

    lastUserRef.current = login

    pushLog({
      message: messages.appLogs.events.signedIn(userDisplayName ?? login),
      status: APP_LOG_STATUSES.SUCCESS,
      source: APP_LOG_SOURCES.APPLICATION,
      actorUsername: userDisplayName ?? login,
    })
  }, [session, pushLog, userDisplayName, messages])

  useEffect(() => {
    if (connectionStatus === lastStatusRef.current) return
    lastStatusRef.current = connectionStatus

    const client = getClient()

    logSystemEvent(getConnectionLogEntry({
      messages,
      status: connectionStatus,
      channel: client.currentChannel,
      reconnectAttempts: client.reconnectAttempts,
      failureReason: client.failureReason,
      isIntentionallyDisconnected: client.isIntentionallyDisconnected,
    }))
  }, [connectionStatus, logSystemEvent, getClient, messages])

  useEffect(() => {
    if (chatAccessStatus === lastChatAccessRef.current) return
    lastChatAccessRef.current = chatAccessStatus

    logSystemEvent(getChatAccessLogEntry(chatAccessStatus, getClient().currentChannel, messages))
  }, [chatAccessStatus, logSystemEvent, getClient, messages])
}
