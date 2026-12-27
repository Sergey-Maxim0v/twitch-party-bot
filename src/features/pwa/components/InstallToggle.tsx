import { type FC } from 'react'
import { LuDownload, LuInfo } from 'react-icons/lu'
import { PWA_INSTALL_VARIANTS } from '../../../constants/pwa.constants.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { usePwaInstall } from '../hooks/usePwaInstall.ts'
import type { PwaInstallVariant } from '../types/index.ts'
import {
  HEADER_MENU_ITEM_BADGE_CLASS,
  HEADER_MENU_ITEM_NEUTRAL_CLASS,
} from '../../../constants/header-menu.constants.ts'

interface InstallToggleProps {
  className?: string;
  variant?: PwaInstallVariant;
}

/**
 * Общая кнопка установки PWA или открытия инструкции.
 */
export const InstallToggle: FC<InstallToggleProps> = ({ className = '', variant = PWA_INSTALL_VARIANTS.MENU }) => {
  const { messages } = useLocale()
  const {
    canInstall,
    isInstructionsOpen,
    needsManualInstructions,
    openInstructions,
    promptInstall,
  } = usePwaInstall()

  if (!canInstall && !needsManualInstructions) return null

  const isInstallAction = canInstall
  const Icon = isInstallAction ? LuDownload : LuInfo
  const ariaLabel = isInstallAction ? messages.pwa.aria.install : messages.pwa.aria.instructions
  const label = isInstallAction ? messages.pwa.install : messages.pwa.instructions

  const handleClick = (): void => {
    if (isInstallAction) {
      void promptInstall()
      return
    }

    openInstructions()
  }

  if (variant === PWA_INSTALL_VARIANTS.BUTTON) {
    return (
      <button
        aria-label={ariaLabel}
        className={`btn btn-outline btn-sm rounded-xl flex items-center gap-2 ${className}`}
        onClick={handleClick}
        type="button"
      >
        <Icon className="text-lg" />
        <span>{label}</span>
      </button>
    )
  }

  return (
    <button
      aria-expanded={needsManualInstructions ? isInstructionsOpen : undefined}
      aria-haspopup={needsManualInstructions ? 'dialog' : undefined}
      aria-label={ariaLabel}
      className={HEADER_MENU_ITEM_NEUTRAL_CLASS}
      onClick={handleClick}
      type="button"
    >
      <span className="flex items-center gap-2 text-sm">
        <Icon className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium">{messages.pwa.menuLabel}</span>
      </span>

      <span className={HEADER_MENU_ITEM_BADGE_CLASS}>
        <Icon className="text-[10px]" />
        <span>{label}</span>
      </span>
    </button>
  )
}
