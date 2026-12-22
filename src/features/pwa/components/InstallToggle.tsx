import { type FC } from 'react'
import { LuDownload, LuInfo } from 'react-icons/lu'
import {
  PWA_INSTALL_ARIA_LABELS,
  PWA_INSTALL_UI_MESSAGES,
  PWA_INSTALL_VARIANTS,
} from '../../../constants/pwa.constants.ts'
import { usePwaInstall } from '../hooks/usePwaInstall.ts'
import type { PwaInstallVariant } from '../types/index.ts'

interface InstallToggleProps {
  className?: string;
  variant?: PwaInstallVariant;
}

/**
 * Общая кнопка установки PWA или открытия инструкции.
 */
export const InstallToggle: FC<InstallToggleProps> = ({ className = '', variant = PWA_INSTALL_VARIANTS.MENU }) => {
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
  const ariaLabel = isInstallAction ? PWA_INSTALL_ARIA_LABELS.INSTALL : PWA_INSTALL_ARIA_LABELS.INSTRUCTIONS
  const label = isInstallAction ? PWA_INSTALL_UI_MESSAGES.INSTALL : PWA_INSTALL_UI_MESSAGES.INSTRUCTIONS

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
      className="flex items-center justify-between w-full px-3 py-2.5 hover:bg-base-100 active:bg-primary active:text-primary-content rounded-lg transition-colors select-none text-left"
      onClick={handleClick}
      type="button"
    >
      <span className="flex items-center gap-2 text-sm">
        <Icon className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium">{PWA_INSTALL_UI_MESSAGES.MENU_LABEL}</span>
      </span>

      <span className="badge badge-sm font-medium opacity-70 flex items-center gap-1 text-xs shrink-0">
        <Icon className="text-[10px]" />
        <span>{label}</span>
      </span>
    </button>
  )
}
