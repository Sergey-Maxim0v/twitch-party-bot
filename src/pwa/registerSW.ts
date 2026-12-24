import { registerSW } from 'virtual:pwa-register'
import { pwaUpdateToastStore } from './updateToastStore.ts'

/**
 * Регистрирует service worker и уведомляет о доступном обновлении.
 * Новая версия активируется при следующем холодном запуске приложения.
 */
export const registerPwaSW = (): void => {
  registerSW({
    immediate: true,
    onNeedRefresh() {
      pwaUpdateToastStore.show()
    },
  })
}
