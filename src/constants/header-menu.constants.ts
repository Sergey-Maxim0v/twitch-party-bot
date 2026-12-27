/**
 * Общие CSS-классы элементов выпадающего меню шапки.
 */
export const HEADER_MENU_ITEM_BASE_CLASS =
  'flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors select-none'

/**
 * CSS-классы нейтрального пункта меню настроек.
 */
export const HEADER_MENU_ITEM_NEUTRAL_CLASS =
  `${HEADER_MENU_ITEM_BASE_CLASS} w-full hover:bg-base-100 active:bg-primary active:text-primary-content text-left`

/**
 * CSS-классы пункта меню выбора канала.
 */
export const HEADER_MENU_ITEM_CHANNEL_CLASS =
  `${HEADER_MENU_ITEM_BASE_CLASS} hover:bg-base-100 active:bg-primary active:text-primary-content`

/**
 * CSS-классы пункта меню входа.
 */
export const HEADER_MENU_ITEM_LOGIN_CLASS =
  `${HEADER_MENU_ITEM_BASE_CLASS} hover:bg-primary/10 active:bg-primary active:text-primary-content`

/**
 * CSS-классы пункта меню выхода.
 */
export const HEADER_MENU_ITEM_LOGOUT_CLASS =
  `${HEADER_MENU_ITEM_BASE_CLASS} hover:bg-error/10`

/**
 * CSS-классы бейджа значения в нейтральном пункте меню.
 */
export const HEADER_MENU_ITEM_BADGE_CLASS =
  'badge badge-sm font-medium opacity-70 flex items-center gap-1 text-xs shrink-0'
