/**
 * Идентификатор клиента Twitch OAuth-приложения.
 *
 * @see {@link https://dev.twitch.tv/docs/authentication/register-app}
 */
export const TWITCH_CLIENT_ID = import.meta.env.VITE_TWITCH_CLIENT_ID

/**
 * Базовый URL OAuth-сервиса Twitch.
 */
export const TWITCH_AUTH_BASE_URL = 'https://id.twitch.tv/oauth2'

/**
 * URL возврата на приложение после прохождения авторизации.
 */
export const TWITCH_AUTH_REDIRECT_URI = window.location.origin + window.location.pathname

/**
 * Области доступа, запрашиваемые у Twitch.
 *
 * @see {@link https://dev.twitch.tv/docs/authentication/scopes/#irc-chat-scopes}
 */
export const TWITCH_AUTH_SCOPES = {
  READ_CHAT: 'chat:read',
  WRITE_CHAT: 'chat:edit',
}

/**
 * Коды ошибок, возвращаемые сервером авторизации Twitch.
 */
export const TWITCH_AUTH_ERRORS = {
  CSRF_FAILED: 'CSRF_VALIDATION_FAILED',
}

/**
 * Результаты проверки OAuth-параметра `state`.
 */
export const AUTH_STATE_VALIDATION_RESULTS = {
  VALID: 'valid',
  INVALID: 'invalid',
  EXPIRED: 'expired',
  UNAVAILABLE: 'unavailable',
} as const

/**
 * Имена параметров URL, которые Twitch возвращает после редиректа.
 */
export const TWITCH_AUTH_URL_PARAMS = {
  ACCESS_TOKEN: 'access_token',
  ERROR: 'error',
  ERROR_DESCRIPTION: 'error_description',
  STATE: 'state',
} as const

/**
 * Статусы проверки OAuth-токена.
 */
export const TWITCH_TOKEN_VALIDATION_STATUSES = {
  VALID: 'valid',
  INVALID: 'invalid',
  UNAVAILABLE: 'unavailable',
} as const

/**
 * HTTP-статус, которым Twitch сообщает о недействительном токене.
 */
export const TWITCH_UNAUTHORIZED_STATUS = 401

/**
 * HTTP-статусы, при которых Twitch отклоняет переданный токен.
 */
export const TWITCH_TOKEN_REJECTED_STATUSES: readonly number[] = [400, TWITCH_UNAUTHORIZED_STATUS]

/**
 * Хранилище, в котором лежит попытка входа.
 */
export const TWITCH_AUTH_STATE_STORAGE_KIND = 'sessionStorage'

/**
 * Ключ хранилища для попытки входа (`state`), защищающей OAuth-поток от CSRF.
 */
export const TWITCH_AUTH_STATE_STORAGE_KEY = 'twitch_oauth_state'

/**
 * Этапы процесса авторизации.
 */
export const TWITCH_AUTH_STAGES = {
  IDLE: 'idle',
  VALIDATING: 'validating',
  SUCCESS: 'success',
  ERROR: 'error',
}

/**
 * Интервал фоновой проверки токена (45 минут).
 */
export const TWITCH_TOKEN_VALIDATION_INTERVAL_MS = 45 * 60 * 1000

/**
 * Срок жизни попытки входа (10 минут).
 *
 * После истечения срока `state` считается просроченным и больше не принимается.
 */
export const TWITCH_AUTH_STATE_TTL_MS = 10 * 60 * 1000

/**
 * Таймаут запроса проверки токена (10 секунд).
 *
 * Без него «зависший» ответ Twitch навсегда блокирует авторизацию.
 */
export const TWITCH_TOKEN_VALIDATION_TIMEOUT_MS = 10 * 1000

/**
 * Задержка закрытия модального окна после успешной авторизации.
 */
export const TWITCH_AUTH_SUCCESS_CLOSE_DELAY_MS = 1000

/**
 * Статусы проверки канала через Twitch Helix.
 */
export const TWITCH_CHANNEL_PROFILE_STATUSES = {
  FOUND: 'found',
  NOT_FOUND: 'not_found',
  UNAVAILABLE: 'unavailable',
  UNAUTHORIZED: 'unauthorized',
} as const
