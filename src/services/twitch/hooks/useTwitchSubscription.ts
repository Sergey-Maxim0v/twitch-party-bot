import { useEffect } from 'react'
import { useSocketContext } from '../../socket/hooks/useSocketContext.ts'
import type { ParsedIrcMessage } from '../types.ts'

interface UseTwitchSubscriptionOptions {
  /** Разрешает подписку на входящие IRC-сообщения. */
  enabled?: boolean;
}

/**
 * Базовый хук для подписки на события Twitch IRC.
 * Автоматически управляет жизненным циклом подписки.
 * @param callback - Обработчик входящих IRC-сообщений.
 * @param options - Параметры подписки.
 */
export const useTwitchSubscription = (
  callback: (message: ParsedIrcMessage) => void,
  { enabled = true }: UseTwitchSubscriptionOptions = {},
) => {
  const socketContext = useSocketContext()

  useEffect(() => {
    if (!enabled || !socketContext?.subscribe) return

    const unsubscribe = socketContext.subscribe(callback)

    return () => {
      unsubscribe()
    }
  }, [enabled, socketContext, callback])
}
