import { type FC } from 'react'
import { useQueueSettings } from '../hooks/useQueueSettings.ts'
import { DANGER_ACTION_BUTTON_CLASS } from '../../../constants/ui.constants.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import type { SettingsSectionProps } from '../types.ts'
import { SettingsSection } from './SettingsSection.tsx'

/**
 * Секция сброса настроек очереди к значениям по умолчанию.
 */
export const QueueResetSection: FC<SettingsSectionProps> = ({ titleClassName = '', className = '' }) => {
  const { resetSettings } = useQueueSettings()
  const { messages } = useLocale()
  return (
    <SettingsSection
      className={className}
      title={messages.queue.settings.sections.reset}
      titleClassName={titleClassName}
    >
      <button
        className={DANGER_ACTION_BUTTON_CLASS}
        onClick={() => resetSettings()}
        type="button"
      >
        {messages.queue.settings.reset.button}
      </button>
    </SettingsSection>
  )
}
