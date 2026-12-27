import { type FC, useEffect, useRef } from 'react'
import { LuDownload } from 'react-icons/lu'
import { PWA_INSTRUCTION_TITLE_ID } from '../../../constants/pwa.constants.ts'
import { useEscapeKey } from '../../../hooks/useEscapeKey.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import type { PwaInstructionPlatform } from '../types'

interface InstallInstructionsModalProps {
  onClose: () => void;
  platform: PwaInstructionPlatform;
}

/**
 * Модальное окно с короткой инструкцией ручной установки PWA.
 */
export const InstallInstructionsModal: FC<InstallInstructionsModalProps> = ({ onClose, platform }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { messages } = useLocale()

  useEscapeKey(onClose)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  const steps = messages.pwa.steps[platform]

  return (
    <div
      aria-labelledby={PWA_INSTRUCTION_TITLE_ID}
      aria-modal="true"
      className="modal modal-open z-200"
      role="dialog"
    >
      <div className="modal-box max-w-md flex flex-col gap-4 p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <LuDownload className="text-xl" />
          </div>

          <h3 className="font-bold text-lg text-base-content" id={PWA_INSTRUCTION_TITLE_ID}>
            {messages.pwa.instructionsTitle}
          </h3>
        </div>

        <ol className="list-decimal list-inside space-y-2 text-sm text-base-content/70">
          {steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <div className="modal-action mt-2">
          <button
            className="btn btn-primary btn-sm"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            {messages.pwa.instructionsClose}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="modal-backdrop bg-black/40 backdrop-blur-xs cursor-pointer"
        onClick={onClose}
      />
    </div>
  )
}
