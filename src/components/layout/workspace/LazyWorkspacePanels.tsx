import { lazy } from 'react'

export const QueueSettingsPanel = lazy(() => import('../../../features/queue-settings/components/QueueSettingsPanel.tsx').then(module => ({ default: module.QueueSettingsPanel })))
export const QueueLogsPanel = lazy(() => import('../../../features/app-logs/components/QueueLogsPanel.tsx').then(module => ({ default: module.QueueLogsPanel })))
export const QueuePanel = lazy(() => import('../../../features/queue/components/QueuePanel.tsx').then(module => ({ default: module.QueuePanel })))
export const TwitchChat = lazy(() => import('../../../services/twitch/components/TwitchChat.tsx').then(module => ({ default: module.TwitchChat })))
