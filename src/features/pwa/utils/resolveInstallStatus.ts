import { PWA_INSTALL_STATUSES, PWA_INSTRUCTION_PLATFORMS } from '../../../constants/pwa.constants.ts'
import type { PwaInstallSnapshot, PwaInstallStatus } from '../types/index.ts'

/**
 * Превращает снимок состояния в один взаимоисключающий статус установки.
 */
export const resolveInstallStatus = ({
  isInstalled,
  platform,
  promptEvent,
}: PwaInstallSnapshot): PwaInstallStatus => {
  if (isInstalled) return PWA_INSTALL_STATUSES.INSTALLED
  if (promptEvent) return PWA_INSTALL_STATUSES.INSTALLABLE
  if (platform !== PWA_INSTRUCTION_PLATFORMS.UNAVAILABLE) return PWA_INSTALL_STATUSES.MANUAL

  return PWA_INSTALL_STATUSES.UNAVAILABLE
}
