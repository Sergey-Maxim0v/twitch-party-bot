import type { QueueSettings } from '../../queue-settings/types.ts'
import { APP_LOG_STATUSES, type AppLogItem } from '../../app-logs/types.ts'
import type { AppLogsContextValue } from '../../app-logs/context/AppLogsInstance.ts'
import { getMessages } from '../../locale/store/localeStore.ts'

export interface HandleBanPlayerArgs {
  /** Логин/никнейм пользователя для занесения в бан-лист */
  username: string;
  /** Красивое отображаемое имя (для логов) */
  displayedUsername?: string;
  /** Источник вызова команды (чат/интерфейс) */
  source: AppLogItem['source'];
  /** Никнейм того, кто выдал бан */
  actorUsername: string;
  /** Текущие настройки очереди */
  settings: QueueSettings;
  /** Функция обновления настроек */
  updateSettings: (newSettings: Partial<QueueSettings>) => void;
  /** Хелпер провайдера для записи логов */
  pushLog: AppLogsContextValue['pushLog'];
}

interface HandleBanPlayerResult {
  /** Флаг, указывающий, был ли успешно добавлен пользователь в бан-лист */
  isBanned: boolean;
}

/**
 * Добавляет игрока во внутренний бан-лист настроек очереди.
 *
 * @returns Признак успешного добавления в бан-лист.
 */
export const handleBanPlayer = ({
  username,
  displayedUsername,
  source,
  actorUsername,
  settings,
  updateSettings,
  pushLog,
}: HandleBanPlayerArgs): HandleBanPlayerResult => {
  const targetLogin = username.toLowerCase()
  const displayName = displayedUsername || username

  const alreadyBanned = settings.banList.some(b => b.toLowerCase() === targetLogin)

  const pushBanlistLog = (message: string) => {
    pushLog({
      message,
      status: APP_LOG_STATUSES.WARNING,
      source,
      actorUsername,
    })
  }

  if (alreadyBanned) {
    pushBanlistLog(getMessages().queue.logs.banList.alreadyBanned(displayName))

    return { isBanned: false }
  }

  const updatedBanList = [...settings.banList, username]
  updateSettings({ banList: updatedBanList })

  pushBanlistLog(getMessages().queue.logs.banList.banned(displayName))

  return { isBanned: true }
}
