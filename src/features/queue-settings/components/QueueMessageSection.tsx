import { type FC } from 'react'
import { useQueueSettings } from '../hooks/useQueueSettings.ts'
import { SettingsCheckbox } from './SettingsCheckbox.tsx'
import { SettingsNumberInput } from './SettingsNumberInput.tsx'
import { SettingsTextInput } from './SettingsTextInput.tsx'
import { QUEUE_MESSAGE_PREFIX_MAX_LENGTH } from '../../../constants/queue.constants.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { getPrefixCommandConflict } from '../utils/getPrefixCommandConflict.ts'
import type { SettingsSectionProps } from '../types.ts'
import { Marks } from './Marks.tsx'
import { SettingsSection } from './SettingsSection.tsx'

/**
 * Секция разрешений и настроек сообщений бота.
 */
export const QueueMessageSection: FC<Pick<SettingsSectionProps, 'titleClassName'>> = ({ titleClassName = '' }) => {
  const { settings, updateSettings } = useQueueSettings()
  const { messages } = useLocale()
  const notificationLabels = messages.queue.settings.labels.notifications
  const settingLabels = messages.queue.settings.labels.settings
  const notificationsDisabled = !settings.chatNotificationPermissions.allowSending
  const commandNames = Object.values(settings.commands).map(command => command.name)

  const validatePrefix = (value: string): string | null => {
    const conflict = getPrefixCommandConflict(value, commandNames)

    return conflict ? messages.queue.settings.command.prefixConflict(conflict) : null
  }

  const handlePermissionsChange = (key: keyof typeof settings.chatNotificationPermissions, val: boolean) => {
    updateSettings({
      chatNotificationPermissions: {
        ...settings.chatNotificationPermissions,
        [key]: val,
      },
    })
  }

  return (
    <SettingsSection title={messages.queue.settings.sections.messages} titleClassName={titleClassName}>

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.allowSending}
        label={notificationLabels.allowSending}
        onChange={checked => handlePermissionsChange('allowSending', checked)}
      />

      <SettingsTextInput
        label={messages.queue.settings.messagePrefix.label}
        max={QUEUE_MESSAGE_PREFIX_MAX_LENGTH}
        onChange={val => { updateSettings({ messagePrefix: val }) }}
        placeholder={messages.queue.settings.messagePrefix.placeholder}
        validate={validatePrefix}
        value={settings.messagePrefix}
      />

      <Marks />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onQueueOpen}
        disabled={notificationsDisabled}
        label={notificationLabels.onQueueOpen}
        onChange={checked => handlePermissionsChange('onQueueOpen', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onQueueFull}
        disabled={notificationsDisabled}
        label={notificationLabels.onQueueFull}
        onChange={checked => handlePermissionsChange('onQueueFull', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onQueueClose}
        disabled={notificationsDisabled}
        label={notificationLabels.onQueueClose}
        onChange={checked => handlePermissionsChange('onQueueClose', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onClearActive}
        disabled={notificationsDisabled}
        label={notificationLabels.onClearActive}
        onChange={checked => handlePermissionsChange('onClearActive', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onClearWaiting}
        disabled={notificationsDisabled}
        label={notificationLabels.onClearWaiting}
        onChange={checked => handlePermissionsChange('onClearWaiting', checked)}
      />

      <SettingsNumberInput
        disabled={notificationsDisabled}
        label={settingLabels.botMessageCooldown}
        max={99}
        min={1}
        onChange={val => { updateSettings({ botMessageCooldown: Number(val) }) }}
        value={settings.botMessageCooldown}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onMemberAdd}
        disabled={notificationsDisabled}
        label={notificationLabels.onMemberAdd}
        onChange={checked => handlePermissionsChange('onMemberAdd', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onMemberRemove}
        disabled={notificationsDisabled}
        label={notificationLabels.onMemberRemove}
        onChange={checked => handlePermissionsChange('onMemberRemove', checked)}
      />

      <SettingsCheckbox
        checked={settings.chatNotificationPermissions.onMemberMove}
        disabled={notificationsDisabled}
        label={notificationLabels.onMemberMove}
        onChange={checked => handlePermissionsChange('onMemberMove', checked)}
      />
    </SettingsSection>
  )
}
