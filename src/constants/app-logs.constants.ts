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
 */
export const APP_LOG_FALLBACK_ACTOR = 'Вы'

/**
 * Отображаемое имя системного актора.
 */
export const APP_LOG_SYSTEM_ACTOR = 'Система'

/**
 * Подписи источников действий для журнала приложения.
 */
export const APP_LOG_SOURCE_LABELS = {
  STREAMER_UI: 'Пользователь приложения',
  CHAT_MODERATOR: 'Модератор в чате',
  CHAT_USER: 'Участник чата',
  APPLICATION: APP_LOG_SYSTEM_ACTOR,
} as const satisfies Record<keyof typeof APP_LOG_SOURCES, string>

/**
 * Никнейм актора для событий, связанных с чатом Twitch.
 */
export const APP_LOG_TWITCH_ACTOR = 'twitch'

/**
 * Тексты приветственного сообщения журнала при запуске приложения.
 */
export const APP_LOG_STARTUP_MESSAGES = {
  WELCOME: 'Добро пожаловать в Twitch Party Bot! Сейчас доступен ручной режим. Войдите через Twitch и выберите канал, чтобы бот автоматически собирал очередь из чата.',
} as const
