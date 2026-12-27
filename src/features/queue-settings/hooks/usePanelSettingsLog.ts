import { useQueueSettings } from './useQueueSettings.ts'
import { useSettingsLog } from './useSettingsLog.ts'
import { useEffect, useRef } from 'react'
import type { QueueMarkKey, QueueSettings } from '../types.ts'
import { formatSettingValue } from '../utils/formatSettingValue.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/** Логирует изменения настроек очереди, сделанные через панель. */
export const usePanelSettingsLog = () => {
  const { settings } = useQueueSettings()
  const { messages } = useLocale()
  const settingLabels = messages.queue.settings.labels.settings
  const notificationLabels = messages.queue.settings.labels.notifications
  const commandLabels = messages.queue.settings.labels.commands
  const logChange = useSettingsLog()

  const prevSettingsRef = useRef<QueueSettings | null>(settings)

  useEffect(() => {
    const prev = prevSettingsRef.current

    if (!prev || !settings) {
      prevSettingsRef.current = settings
      return
    }

    (Object.keys(settingLabels) as Array<keyof typeof settingLabels>).forEach(key => {
      const currentVal = settings[key]
      const prevVal = prev[key]

      if (currentVal === prevVal || prevVal === undefined) return

      logChange({
        message: messages.queue.logs.settingChanged(
          settingLabels[key],
          formatSettingValue({ settingKey: key, value: currentVal, labels: messages.queue.settings.value }),
        ),
      })
    })

    if (settings.messagePrefix !== prev.messagePrefix && prev.messagePrefix !== undefined) {
      logChange({
        message: messages.queue.logs.messageSettingChanged(
          messages.queue.settings.messagePrefix.label,
          formatSettingValue({ value: settings.messagePrefix, labels: messages.queue.settings.value }),
        ),
      })
    }

    for (const key of Object.keys(messages.queue.settings.marks) as QueueMarkKey[]) {
      const currentMark = settings.marks[key]
      const prevMark = prev.marks[key]

      if (currentMark === prevMark || prevMark === undefined) continue

      logChange({
        message: messages.queue.logs.markChanged(messages.queue.settings.marks[key].toLowerCase(), prevMark, currentMark),
      })
    }

    (Object.keys(notificationLabels) as Array<keyof typeof notificationLabels>).forEach(key => {
      const currentVal = settings.chatNotificationPermissions?.[key]
      const prevVal = prev.chatNotificationPermissions?.[key]

      if (currentVal === prevVal || prevVal === undefined) return

      logChange({
        message: messages.queue.logs.messageSettingChanged(
          notificationLabels[key],
          formatSettingValue({ value: currentVal, labels: messages.queue.settings.value }),
        ),
      })
    })

    Object.keys(settings.commands ?? {}).forEach(commandKey => {
      const key = commandKey as keyof QueueSettings['commands']
      const currentCmd = settings.commands?.[key]
      const prevCmd = prev.commands?.[key]
      const commandLabel = commandLabels[key]

      if (!currentCmd || !prevCmd) return

      if (currentCmd.name !== prevCmd.name) {
        logChange({
          message: messages.queue.logs.triggerChanged(commandLabel, prevCmd.name, currentCmd.name),
        })
      }

      if (currentCmd.isModeratorOnly !== prevCmd.isModeratorOnly) {
        logChange({
          message: messages.queue.logs.moderatorAccess(
            currentCmd.name,
            commandLabel,
            formatSettingValue({ value: currentCmd.isModeratorOnly, labels: messages.queue.settings.value }),
          ),
        })
      }
    })

    if (settings.currentGame?.key !== prev.currentGame?.key) {
      const gameName = settings.currentGame?.key ?? messages.queue.logs.fallbackGame
      logChange({
        message: messages.queue.logs.gameSelected(gameName),
      })
    }

    prevSettingsRef.current = settings
  }, [settings, logChange, messages, commandLabels, notificationLabels, settingLabels])
}
