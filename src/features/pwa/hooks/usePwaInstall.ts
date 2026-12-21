import { useContext } from 'react'
import { PwaInstallContext } from '../context/PwaInstallInstance.ts'
import type { PwaInstallContextType } from '../types/index.ts'

/**
 * Возвращает общее состояние установки PWA.
 *
 * @throws {Error} Если хук вызван вне `PwaInstallProvider`.
 */
export const usePwaInstall = (): PwaInstallContextType => {
  const context = useContext(PwaInstallContext)

  if (context === undefined) {
    throw new Error('usePwaInstall must be used within a PwaInstallProvider')
  }

  return context
}
