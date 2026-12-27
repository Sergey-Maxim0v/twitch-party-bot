/**
 * Статусы доступности установки PWA.
 */
export const PWA_INSTALL_STATUSES = {
  INSTALLABLE: 'installable',
  INSTALLED: 'installed',
  MANUAL: 'manual',
  UNAVAILABLE: 'unavailable',
} as const

/**
 * Платформы, для которых известна ручная установка PWA.
 */
export const PWA_INSTRUCTION_PLATFORMS = {
  ANDROID: 'android',
  DESKTOP: 'desktop',
  IOS: 'ios',
  UNAVAILABLE: 'unavailable',
} as const

/**
 * Варианты отображения кнопки установки.
 */
export const PWA_INSTALL_VARIANTS = {
  BUTTON: 'button',
  MENU: 'menu',
} as const

/**
 * Идентификатор заголовка модального окна с инструкцией.
 */
export const PWA_INSTRUCTION_TITLE_ID = 'pwa-install-instructions-title'
