interface UpdateToastStore {
  getSnapshot: () => boolean;
  hide: () => void;
  show: () => void;
  subscribe: (listener: () => void) => () => void;
}

const createUpdateToastStore = (): UpdateToastStore => {
  let isVisible = false
  const listeners = new Set<() => void>()

  const update = (next: boolean): void => {
    if (isVisible === next) return

    isVisible = next
    listeners.forEach(listener => listener())
  }

  return {
    getSnapshot: () => isVisible,
    hide: () => update(false),
    show: () => update(true),
    subscribe: listener => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },
  }
}

/** Состояние отображения уведомления о доступном обновлении PWA. */
export const pwaUpdateToastStore = createUpdateToastStore()
