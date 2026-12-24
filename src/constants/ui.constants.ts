import type { ThemeMode } from '../hooks/types/theme.types.ts'
import { LuMoon, LuSun, LuSunMoon } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { TWITCH_CHAT_ACCESS_STATUSES } from './socket.constants.ts'

/**
 * Иконки режимов темы оформления.
 */
export const THEME_MODE_ICONS: Record<ThemeMode, IconType> = {
  nord: LuSun,
  dim: LuMoon,
  system: LuSunMoon,
}

/**
 * Типы окраски индикаторов статуса в стиле DaisyUI.
 */
export const STATUS_BADGE_TYPES = {
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info',
  NEUTRAL: 'neutral',
} as const

/**
 * Тексты статусов соединения и доступа к чату в шапке приложения.
 */
export const STATUS_TEXTS = {
  CONNECTED: 'Подключен',
  RESTRICTED: 'Ограничен',
  BANNED: 'Забанен',
  OFFLINE: 'Не подключен',
  CONNECTING: 'Ожидание',
  DISCONNECTED: 'Отключен',
  FAILED: 'Ошибка',
} as const

/**
 * Тексты кнопок управления соединением.
 */
export const CONNECTION_ACTION_TEXTS = {
  RECONNECT: 'Переподключить',
} as const

/**
 * CSS-классы кнопки ручного переподключения.
 */
export const RECONNECT_BUTTON_CLASS = 'btn btn-error btn-xs font-semibold'

/**
 * CSS-классы кнопки отправки сообщения в зависимости от доступности чата.
 */
export const TWITCH_CHAT_STATUS_BUTTON_CLASSES: Record<string, string> = {
  [TWITCH_CHAT_ACCESS_STATUSES.CONNECTED]: 'btn-primary',
  [TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED]: 'btn-warning text-black',
  [TWITCH_CHAT_ACCESS_STATUSES.OFFLINE]: 'btn-error text-white',
  [TWITCH_CHAT_ACCESS_STATUSES.BANNED]: 'btn-neutral',
}

/**
 * Клавиши, обрабатываемые в полях ввода.
 */
export const INPUT_KEYS = {
  ENTER: 'Enter',
  ESCAPE: 'Escape',
} as const

/**
 * Общие CSS-классы полей ввода (текстовых полей и селектов) на панелях приложения.
 */
export const PANEL_TEXT_INPUT_SURFACE_CLASS = 'rounded-xl border border-base-300/70 bg-base-100/40 text-sm'

/**
 * CSS-класс плейсхолдера текстовых полей ввода (совпадает с подписями переключателей ролей).
 */
export const PANEL_TEXT_INPUT_PLACEHOLDER_CLASS = 'placeholder:text-base-content/50 placeholder:opacity-100'

/**
 * CSS-классы состояния фокуса текстовых полей ввода.
 */
export const PANEL_TEXT_INPUT_FOCUS_CLASS =
  'focus:border-primary/50 focus:ring-2 focus:ring-primary/15 focus:outline-none'

/**
 * CSS-классы серой поверхности секций панели настроек.
 */
export const PANEL_CARD_SURFACE_CLASS = 'rounded-xl bg-base-100/40'

/**
 * CSS-классы контейнера секции панели настроек очереди.
 */
export const SETTINGS_SECTION_CLASS = `p-3 ${PANEL_CARD_SURFACE_CLASS} border border-base-300/60 space-y-4 w-full min-w-0`

/**
 * CSS-классы контейнера секции панели настроек очереди с дополнительным отступом.
 */
export const SETTINGS_SECTION_SPACED_CLASS = `w-full min-w-0 space-y-3 p-3 ${PANEL_CARD_SURFACE_CLASS} border border-base-300/60`

/**
 * CSS-классы кнопки опасного действия во всю ширину.
 */
export const DANGER_ACTION_BUTTON_CLASS = 'btn btn-block btn-error btn-outline btn-sm shadow-sm font-semibold truncate'

/**
 * CSS-классы текстового поля ввода в панели настроек.
 */
export const SETTINGS_INPUT_CLASS = `input input-bordered input-sm h-9 flex-1 min-w-0
  ${PANEL_TEXT_INPUT_SURFACE_CLASS} ${PANEL_TEXT_INPUT_PLACEHOLDER_CLASS} ${PANEL_TEXT_INPUT_FOCUS_CLASS}`

/**
 * CSS-класс поля настройки с ошибкой.
 */
export const SETTINGS_INPUT_ERROR_CLASS = 'input-error'

/**
 * CSS-класс предупреждения под полем настройки.
 */
export const SETTINGS_VALIDATION_ERROR_CLASS = 'text-error text-xs'

/**
 * CSS-классы объявления о доступном обновлении приложения: цвет primary, как у кнопки «Войти».
 */
export const ANNOUNCEMENT_ALERT_CLASS = 'alert text-sm bg-primary text-primary-content border-primary'

/**
 * CSS-классы кнопки действия внутри цветного объявления.
 */
export const ANNOUNCEMENT_ACTION_BUTTON_CLASS =
  'btn btn-ghost btn-sm shrink-0 text-primary-content border-primary-content/40 hover:bg-primary-content/10'

/**
 * CSS-классы карточки подключения чата в ручном режиме:
 * серый фон как у секций настроек и рамка primary (синяя в nord, зелёная в dim).
 */
export const MANUAL_MODE_CARD_CLASS =
  `w-full max-w-xs p-4 ${PANEL_CARD_SURFACE_CLASS} border-2 border-primary flex flex-col items-center text-center gap-3`

/**
 * Параметры поля ввода сообщения в чат.
 */
export const CHAT_INPUT_STYLES = {
  /** Максимальная высота поля в пикселях, после которой появляется прокрутка. */
  MAX_HEIGHT_PX: 128,
  /** Минимальная высота поля ввода (совпадает с высотой полей в очереди). */
  MIN_HEIGHT: '2.25rem',
} as const
