type NavigatorWithStandalone = Navigator & { standalone?: boolean }

/**
 * Проверяет, открыто ли приложение в режиме установленного PWA.
 *
 * `display-mode: standalone` используется большинством браузеров,
 * `navigator.standalone` — Safari на iOS.
 */
export const isPwaStandalone = (): boolean => (
  window.matchMedia('(display-mode: standalone)').matches
  || (navigator as NavigatorWithStandalone).standalone === true
)
