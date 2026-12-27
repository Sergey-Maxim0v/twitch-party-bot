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
 * CSS-классы кнопки ручного переподключения.
 */
export const RECONNECT_BUTTON_CLASS = 'btn btn-error btn-xs font-semibold'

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
export const DANGER_ACTION_BUTTON_CLASS =
  'btn btn-block btn-error btn-outline btn-sm shadow-sm font-semibold truncate hover:bg-error/10 hover:text-error hover:border-error/40'

/**
 * Общая база для кнопок действий на панелях (размер, форма, поведение).
 */
export const PANEL_ACTION_BUTTON_BASE_CLASS =
  'btn btn-sm justify-center gap-2 rounded-xl border font-semibold transition-all duration-200 active:scale-[0.99]'

/**
 * Общие CSS-классы приглушённой primary-кнопки действия на панели (без яркого фона).
 * Визуально соответствует состоянию наведения кнопки "Завершить текущую очередь".
 */
export const PANEL_SUBTLE_PRIMARY_BUTTON_CLASS =
  'border-primary/30 bg-primary/10 text-primary shadow-none hover:border-primary/40 hover:bg-primary/15'

/**
 * CSS-классы кнопки отправки сообщения в чат в зависимости от доступности чата.
 * Сохраняет смену цвета по статусу, но в приглушённом стиле (без яркой заливки).
 */
export const TWITCH_CHAT_STATUS_BUTTON_CLASSES: Record<string, string> = {
  [TWITCH_CHAT_ACCESS_STATUSES.CONNECTED]: PANEL_SUBTLE_PRIMARY_BUTTON_CLASS,
  [TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED]: 'border-warning/35 bg-warning/10 text-warning shadow-none hover:border-warning/50 hover:bg-warning/15',
  [TWITCH_CHAT_ACCESS_STATUSES.OFFLINE]: 'border-error/35 bg-error/10 text-error shadow-none hover:border-error/50 hover:bg-error/15',
  [TWITCH_CHAT_ACCESS_STATUSES.BANNED]: 'border-base-300/70 bg-base-200/60 text-base-content/60 shadow-none hover:border-base-300 hover:bg-base-200',
}

/**
 * Общие CSS-классы чекбоксов настроек: рамка как у выключенного, яркая галочка внутри.
 */
export const SETTINGS_CHECKBOX_BASE_CLASS =
  'checkbox shrink-0 border border-primary/50 bg-transparent text-primary shadow-none checked:border-primary/50 checked:bg-transparent checked:text-primary checked:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20'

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
