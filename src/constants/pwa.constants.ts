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
 * Тексты элементов управления установкой PWA.
 */
export const PWA_INSTALL_UI_MESSAGES = {
  INSTALL: 'Установить',
  INSTRUCTIONS: 'Как установить',
  INSTRUCTIONS_CLOSE: 'Понятно',
  INSTRUCTIONS_TITLE: 'Установка приложения',
  MENU_LABEL: 'установить как приложение (pwa):',
  PROMO_DESCRIPTION: 'Установите приложение на устройство — оно откроется отдельным окном без адресной строки.',
} as const

/**
 * Подписи кнопок установки для клавиатуры и скринридеров.
 */
export const PWA_INSTALL_ARIA_LABELS = {
  INSTALL: 'Установить приложение на устройство',
  INSTRUCTIONS: 'Показать инструкцию по установке приложения',
} as const

/**
 * Шаги ручной установки по платформам.
 */
export const PWA_INSTRUCTION_STEPS = {
  [PWA_INSTRUCTION_PLATFORMS.ANDROID]: [
    'Откройте меню браузера.',
    'Выберите «Установить приложение» или «Добавить на главный экран».',
    'Подтвердите установку.',
  ],
  [PWA_INSTRUCTION_PLATFORMS.DESKTOP]: [
    'Найдите значок установки в адресной строке браузера.',
    'Нажмите на него и подтвердите установку.',
    'После установки приложение откроется в отдельном окне.',
  ],
  [PWA_INSTRUCTION_PLATFORMS.IOS]: [
    'Откройте кнопку «Поделиться» в браузере.',
    'Выберите «На главный экран».',
    'Подтвердите добавление — приложение появится на рабочем столе.',
  ],
  [PWA_INSTRUCTION_PLATFORMS.UNAVAILABLE]: [],
} as const

/**
 * Идентификатор заголовка модального окна с инструкцией.
 */
export const PWA_INSTRUCTION_TITLE_ID = 'pwa-install-instructions-title'
