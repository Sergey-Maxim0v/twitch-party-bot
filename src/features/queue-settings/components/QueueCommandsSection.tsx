import { type FC } from 'react'
import { useQueueSettings } from '../hooks/useQueueSettings.ts'
import { useSettingsLog } from '../hooks/useSettingsLog.ts'
import type { QueueSettings, SettingsSectionProps } from '../types.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { APP_LOG_STATUSES } from '../../app-logs/types.ts'
import { SettingsCommandInput } from './SettingsCommandInput.tsx'
import { getCommandNameConflict } from '../utils/getCommandNameConflict.ts'
import { getPrefixCommandConflict } from '../utils/getPrefixCommandConflict.ts'
import { SettingsSection } from './SettingsSection.tsx'

/**
 * Секция команд чата.
 */
export const QueueCommandsSection: FC<Pick<SettingsSectionProps, 'titleClassName'>> = ({
  titleClassName = '',
}) => {
  const { settings, updateSettings } = useQueueSettings()
  const { messages } = useLocale()
  const commandLabels = messages.queue.settings.labels.commands
  const commandFields = (Object.keys(commandLabels) as Array<keyof QueueSettings['commands']>)
    .map(key => ({ key, label: commandLabels[key] }))
  const logSettings = useSettingsLog()

  const handleCommandChange = (key: keyof typeof settings.commands, name: string) => {
    updateSettings({
      commands: {
        ...settings.commands,
        [key]: { ...settings.commands[key], name },
      },
    })
  }

  const handleModChange = (key: keyof typeof settings.commands, isModeratorOnly: boolean) => {
    updateSettings({
      commands: {
        ...settings.commands,
        [key]: { ...settings.commands[key], isModeratorOnly },
      },
    })
  }

  const validateCommandName = (key: keyof QueueSettings['commands'], value: string): string | null => {
    const prefixConflict = getPrefixCommandConflict(settings.messagePrefix, [value])
    if (prefixConflict) {
      return messages.queue.settings.command.commandPrefixConflict(settings.messagePrefix ?? '')
    }

    const duplicateKey = getCommandNameConflict(value, settings.commands, key)
    return duplicateKey
      ? messages.queue.settings.command.duplicate(
        settings.commands[duplicateKey].name,
        commandLabels[duplicateKey],
      )
      : null
  }

  const handleCommandRejected = (key: keyof QueueSettings['commands'], error: string) => {
    logSettings({
      message: messages.queue.settings.command.reject(
        error,
        commandLabels[key],
        settings.commands[key].name,
      ),
      status: APP_LOG_STATUSES.ERROR,
    })
  }

  return (
    <SettingsSection title={messages.queue.settings.sections.commands} titleClassName={titleClassName}>
      {commandFields.map(({ key, label }) => (
        <SettingsCommandInput
          commandValue={settings.commands[key].name}
          isModeratorValue={settings.commands[key].isModeratorOnly}
          key={key}
          label={label}
          onCommandChange={val => handleCommandChange(key, val)}
          onCommandRejected={error => handleCommandRejected(key, error)}
          onModeratorChange={chk => handleModChange(key, chk)}
          validate={value => validateCommandName(key, value)}
        />
      ))}
    </SettingsSection>
  )
}
