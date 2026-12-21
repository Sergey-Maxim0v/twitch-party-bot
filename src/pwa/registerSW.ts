import { registerSW } from 'virtual:pwa-register'

const PWA_UPDATE_TOAST_ID = 'pwa-update-toast'

const PWA_UPDATE_MESSAGE = 'Доступна новая версия приложения. Она применится после перезапуска.'
const PWA_UPDATE_DISMISS_LABEL = 'Закрыть'

/**
 * Показывает неблокирующее уведомление о доступном обновлении PWA.
 */
const showUpdateToast = (): void => {
  if (document.getElementById(PWA_UPDATE_TOAST_ID)) return

  const toast = document.createElement('div')
  toast.id = PWA_UPDATE_TOAST_ID
  toast.className = 'toast toast-end toast-bottom z-50'

  const alert = document.createElement('div')
  alert.className = 'alert alert-info shadow-lg max-w-sm'
  alert.setAttribute('role', 'status')

  const message = document.createElement('span')
  message.className = 'text-sm'
  message.textContent = PWA_UPDATE_MESSAGE

  const dismissButton = document.createElement('button')
  dismissButton.type = 'button'
  dismissButton.className = 'btn btn-sm btn-ghost text-info-content border-info-content hover:text-info'
  dismissButton.textContent = PWA_UPDATE_DISMISS_LABEL
  dismissButton.addEventListener('click', () => {
    toast.remove()
  })

  alert.append(message, dismissButton)
  toast.append(alert)
  document.body.append(toast)
}

/**
 * Регистрирует service worker и уведомляет о доступном обновлении.
 * Новая версия активируется при следующем холодном запуске приложения.
 */
export const registerPwaSW = (): void => {
  registerSW({
    immediate: true,
    onNeedRefresh() {
      showUpdateToast()
    },
  })
}
