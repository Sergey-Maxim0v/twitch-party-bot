import { type FC, useCallback } from 'react'
import { useQueueSettings } from '../hooks/useQueueSettings.ts'
import { SettingsNumberInput } from './SettingsNumberInput.tsx'
import { SettingsCheckbox } from './SettingsCheckbox.tsx'
import { useQueue } from '../../queue/hooks/useQueue.ts'
import { APP_LOG_SOURCES } from '../../app-logs/types.ts'
import { useActorUsername } from '../../auth/hooks/useActorUsername.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import type { SettingsSectionProps } from '../types.ts'
import { SettingsSection } from './SettingsSection.tsx'

/**
 * Секция основных настроек очереди.
 */
export const QueueGeneralSettings: FC<Pick<SettingsSectionProps, 'titleClassName'>> = ({ titleClassName }) => {
  const { settings, updateSettings } = useQueueSettings()
  const { messages } = useLocale()
  const settingLabels = messages.queue.settings.labels.settings
  const { balanceQueues } = useQueue()
  const actorUsername = useActorUsername('')

  const handleChangeQueueLimit = useCallback((val: number) => {
    updateSettings({ maxQueueSize: val })

    balanceQueues({
      source: APP_LOG_SOURCES.STREAMER_UI,
      actorUsername,
      overrideMaxQueueSize: val,
    })
  }, [actorUsername, balanceQueues, updateSettings])

  const handleChangeMoveOnSizeChange = useCallback((checked: boolean) => {
    updateSettings({ moveOnSizeChange: checked })

    if (checked) {
      balanceQueues({ source: APP_LOG_SOURCES.STREAMER_UI, actorUsername, overrideMoveOnSizeChange: checked })
    }
  }, [actorUsername, balanceQueues, updateSettings])

  return (
    <SettingsSection title={messages.queue.settings.sections.general} titleClassName={titleClassName}>

      <SettingsNumberInput
        label={ `${settingLabels.maxQueueSize} (0 - ${messages.queue.settings.value.unlimited})`}
        max={99}
        min={0}
        onChange={handleChangeQueueLimit}
        value={settings.maxQueueSize}
      />

      <SettingsCheckbox
        checked={settings.allowPreJoin}
        label={settingLabels.allowPreJoin}
        onChange={checked => {
          updateSettings({ allowPreJoin: checked })

          if (!checked) {
            updateSettings({ allowMultipleEntries: false })
          }
        }}
      />

      <SettingsCheckbox
        checked={settings.allowMultipleEntries}
        disabled={!settings.allowPreJoin}
        label={settingLabels.allowMultipleEntries}
        onChange={checked => { updateSettings({ allowMultipleEntries: checked }) }}
      />

      <SettingsCheckbox
        checked={settings.moveOnSizeChange}
        label={settingLabels.moveOnSizeChange}
        onChange={handleChangeMoveOnSizeChange}
      />

      <SettingsNumberInput
        label={settingLabels.gamesPlayedCooldown}
        max={99}
        min={0}
        onChange={val => { updateSettings({ gamesPlayedCooldown: Number(val) || 0 }) }}
        value={settings.gamesPlayedCooldown}
      />

      <SettingsNumberInput
        label={settingLabels.sessionHistoryCooldown}
        max={1440}
        min={0}
        onChange={val => { updateSettings({ sessionHistoryCooldown: Number(val) || 0 }) }}
        value={settings.sessionHistoryCooldown}
      />

      <SettingsNumberInput
        label={settingLabels.maxGamesPerUser}
        max={99}
        min={0}
        onChange={val => { updateSettings({ maxGamesPerUser: Number(val) || 0 }) }}
        value={settings.maxGamesPerUser || 0}
      />

      <SettingsCheckbox
        checked={settings.prioritizeSubscribers || false}
        disabled={settings.subscribersOnly}
        label={settingLabels.prioritizeSubscribers}
        onChange={checked => { updateSettings({ prioritizeSubscribers: checked }) }}
      />

      <SettingsCheckbox
        checked={settings.subscribersOnly || false}
        label={settingLabels.subscribersOnly}
        onChange={checked => { updateSettings({ subscribersOnly: checked }) }}
      />
    </SettingsSection>
  )
}
