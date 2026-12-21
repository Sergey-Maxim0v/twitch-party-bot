import { PWA_INSTALL_STATUSES } from '../../../constants/pwa.constants.ts'
import type { BeforeInstallPromptEvent, PwaInstallSnapshot } from '../types/index.ts'
import { isPwaStandalone } from '../utils/isPwaStandalone.ts'
import { resolveInstallStatus } from '../utils/resolveInstallStatus.ts'
import { resolveInstructionPlatform } from '../utils/resolveInstructionPlatform.ts'

/** Единое хранилище состояния установки PWA. */
export interface PwaInstallStore {
  /** Возвращает актуальный снимок состояния. */
  getSnapshot: () => PwaInstallSnapshot;
  /** Подписывает слушателя на изменения состояния. */
  subscribe: (listener: () => void) => () => void;
  /** Показывает системный диалог установки, если он доступен. */
  promptInstall: () => Promise<void>;
  /** Открывает инструкцию ручной установки. */
  openInstructions: () => void;
  /** Закрывает инструкцию ручной установки. */
  closeInstructions: () => void;
}

const createPwaInstallStore = (): PwaInstallStore => {
  let snapshot: PwaInstallSnapshot = {
    isInstalled: isPwaStandalone(),
    isInstructionsOpen: false,
    platform: resolveInstructionPlatform(),
    promptEvent: null,
  }

  const listeners = new Set<() => void>()
  const standaloneQuery = window.matchMedia('(display-mode: standalone)')

  const notify = (): void => {
    listeners.forEach(listener => listener())
  }

  const update = (next: PwaInstallSnapshot): void => {
    const isManual = resolveInstallStatus(next) === PWA_INSTALL_STATUSES.MANUAL

    snapshot = isManual ? next : { ...next, isInstructionsOpen: false }
    notify()
  }

  const handleBeforeInstallPrompt = (event: Event): void => {
    event.preventDefault()

    const promptEvent = event as BeforeInstallPromptEvent
    if (snapshot.promptEvent === promptEvent) return

    update({ ...snapshot, promptEvent })
  }

  const handleAppInstalled = (): void => {
    if (snapshot.isInstalled && !snapshot.promptEvent) return

    update({ ...snapshot, isInstalled: true, promptEvent: null })
  }

  const handleStandaloneChange = (event: MediaQueryListEvent): void => {
    update({ ...snapshot, isInstalled: event.matches })
  }

  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.addEventListener('appinstalled', handleAppInstalled)
  standaloneQuery.addEventListener('change', handleStandaloneChange)

  return {
    getSnapshot: () => snapshot,

    subscribe: listener => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },

    promptInstall: async () => {
      const { isInstalled, promptEvent } = snapshot
      if (!promptEvent || isInstalled) return

      // Событие одноразовое: убираем его до вызова, чтобы повторный клик не вызвал prompt дважды.
      update({ ...snapshot, promptEvent: null })

      try {
        const choice = promptEvent.userChoice
        await promptEvent.prompt()

        const result = await choice.catch(() => ({ outcome: 'dismissed', platform: '' } as const))
        if (result.outcome === 'accepted') {
          update({ ...snapshot, isInstalled: true })
        }
      } catch {
        // Отказ или ошибка системного диалога не должны влиять на работу приложения.
      }
    },

    openInstructions: () => {
      if (resolveInstallStatus(snapshot) !== PWA_INSTALL_STATUSES.MANUAL) return
      if (snapshot.isInstructionsOpen) return

      update({ ...snapshot, isInstructionsOpen: true })
    },

    closeInstructions: () => {
      if (!snapshot.isInstructionsOpen) return

      update({ ...snapshot, isInstructionsOpen: false })
    },
  }
}

/** Синглтон обработчиков PWA-событий, общий для всего приложения. */
export const pwaInstallStore = createPwaInstallStore()
