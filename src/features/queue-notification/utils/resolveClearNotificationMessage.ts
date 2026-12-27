import type { QueueSettings } from '../../queue-settings/types.ts'
import type { Messages } from '../../locale/locales/index.ts'

/**
 * Возвращает текст уведомления об очистке очередей с учётом разрешённых списков.
 * `null` — уведомление отправлять не нужно.
 */
export const resolveClearNotificationMessage = (
  permissions: QueueSettings['chatNotificationPermissions'],
  messages: Messages['queue']['chatMessages']['notifications'],
): string | null => {
  if (permissions.onClearActive && permissions.onClearWaiting) {
    return messages.clearedAll
  }

  if (permissions.onClearActive) {
    return messages.clearedActive
  }

  if (permissions.onClearWaiting) {
    return messages.clearedWaiting
  }

  return null
}
