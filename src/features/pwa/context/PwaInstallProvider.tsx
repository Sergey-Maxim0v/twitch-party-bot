import { type FC, useCallback, useMemo, useSyncExternalStore } from 'react'
import { PWA_INSTALL_STATUSES } from '../../../constants/pwa.constants.ts'
import type { ChildrenProps } from '../../../types/common.types.ts'
import { InstallInstructionsModal } from '../components/InstallInstructionsModal.tsx'
import { pwaInstallStore } from '../store/pwaInstallStore.ts'
import type { PwaInstallContextType } from '../types/index.ts'
import { resolveInstallStatus } from '../utils/resolveInstallStatus.ts'
import { PwaInstallContext } from './PwaInstallInstance.ts'

/**
 * Провайдер общего состояния установки PWA.
 * Один раз подключает обработчики браузерных событий и даёт UI общие признаки.
 */
export const PwaInstallProvider: FC<ChildrenProps> = ({ children }) => {
  const snapshot = useSyncExternalStore(
    pwaInstallStore.subscribe,
    pwaInstallStore.getSnapshot,
    pwaInstallStore.getSnapshot,
  )

  const status = resolveInstallStatus(snapshot)

  const promptInstall = useCallback(async (): Promise<void> => {
    await pwaInstallStore.promptInstall()
  }, [])

  const openInstructions = useCallback((): void => {
    pwaInstallStore.openInstructions()
  }, [])

  const closeInstructions = useCallback((): void => {
    pwaInstallStore.closeInstructions()
  }, [])

  const contextValue = useMemo<PwaInstallContextType>(() => ({
    canInstall: status === PWA_INSTALL_STATUSES.INSTALLABLE,
    isInstalled: status === PWA_INSTALL_STATUSES.INSTALLED,
    isInstructionsOpen: snapshot.isInstructionsOpen,
    needsManualInstructions: status === PWA_INSTALL_STATUSES.MANUAL,
    openInstructions,
    platform: snapshot.platform,
    promptInstall,
    status,
  }), [status, snapshot.isInstructionsOpen, snapshot.platform, openInstructions, promptInstall])

  return (
    <PwaInstallContext.Provider value={contextValue}>
      {children}
      {snapshot.isInstructionsOpen && (
        <InstallInstructionsModal onClose={closeInstructions} platform={snapshot.platform} />
      )}
    </PwaInstallContext.Provider>
  )
}
