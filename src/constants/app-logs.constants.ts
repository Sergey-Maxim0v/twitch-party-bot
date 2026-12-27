import { getMessages } from '../features/locale/store/localeStore.ts'

/**
 * Максимальное количество записей, хранимых в журнале приложения.
 */
export const APP_LOG_LIMIT = 1000

/**
 * Статусы записей журнала приложения.
 */
export const APP_LOG_STATUSES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
}

/**
 * Источники инициации действий для журнала приложения.
 */
export const APP_LOG_SOURCES = {
  /** Пользователь приложения. */
  STREAMER_UI: 'streamer_ui',
  /** Модератор командой в чате. */
  CHAT_MODERATOR: 'chat_moderator',
  /** Участник чата. */
  CHAT_USER: 'chat_user',
  /** Система. */
  APPLICATION: 'application',
}

/**
 * Имя актора по умолчанию, когда никнейм пользователя недоступен.
 * Предпочитайте читать это значение из `messages.appLogs.fallbackActor`.
 */
export const APP_LOG_FALLBACK_ACTOR = getMessages().appLogs.fallbackActor

/**
 * Отображаемое имя системного актора.
 * Предпочитайте читать это значение из `messages.appLogs.systemActor`.
 */
export const APP_LOG_SYSTEM_ACTOR = getMessages().appLogs.systemActor

/**
 * Подписи источников действий для журнала приложения.
 */
export const APP_LOG_SOURCE_LABELS = {
  get STREAMER_UI() { return getMessages().appLogs.sources.streamerUi },
  get CHAT_MODERATOR() { return getMessages().appLogs.sources.chatModerator },
  get CHAT_USER() { return getMessages().appLogs.sources.chatUser },
  get APPLICATION() { return getMessages().appLogs.sources.application },
} as const satisfies Record<keyof typeof APP_LOG_SOURCES, string>

/**
 * Никнейм актора для событий, связанных с чатом Twitch.
 */
export const APP_LOG_TWITCH_ACTOR = 'twitch'

/**
 * Тексты приветственного сообщения журнала при запуске приложения.
 */
export const APP_LOG_STARTUP_MESSAGES = {
  get WELCOME() { return getMessages().appLogs.welcome },
} as const
