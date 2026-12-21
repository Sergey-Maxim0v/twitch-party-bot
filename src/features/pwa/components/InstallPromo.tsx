import { type FC } from 'react'
import { PWA_INSTALL_UI_MESSAGES, PWA_INSTALL_VARIANTS } from '../../../constants/pwa.constants.ts'
import { usePwaInstall } from '../hooks/usePwaInstall.ts'
import { InstallToggle } from './InstallToggle.tsx'

/**
 * Блок установки PWA на экране до авторизации.
 */
export const InstallPromo: FC = () => {
  const { canInstall, needsManualInstructions } = usePwaInstall()

  if (!canInstall && !needsManualInstructions) return null

  return (
    <div className="w-full flex flex-col items-center gap-2 border-t border-base-content/10 pt-4 mt-1">
      <p className="text-xs text-base-content/60 leading-relaxed max-w-sm">
        {PWA_INSTALL_UI_MESSAGES.PROMO_DESCRIPTION}
      </p>

      <InstallToggle variant={PWA_INSTALL_VARIANTS.BUTTON} />
    </div>
  )
}
