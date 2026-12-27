import { Suspense } from 'react'
import { CollapsiblePanel } from '../../panel/CollapsiblePanel.tsx'
import { ErrorBoundary } from '../../../error-boundary/components/ErrorBoundary.tsx'
import {
  QueueLogsPanel,
  QueuePanel,
  QueueSettingsPanel,
  TwitchChat,
} from '../LazyWorkspacePanels.tsx'
import type { Messages } from '../../../../features/locale/locales/index.ts'
import type { WorkspaceDirections } from '../../panel/utils/getPanelDirections.ts'
import type { UseWorkspacePanelProps } from '../hooks/useWorkspacePanels.ts'
import { type PanelKey, resolvePanelToggle } from './resolvePanelToggle.ts'

interface CreateWorkspacePanelProps extends UseWorkspacePanelProps {
  /** Общие CSS-классы панелей. */
  panelStyle: string;
  /** Направления раскладки панелей. */
  directions: WorkspaceDirections;
  /** Локализованные заголовки панелей. */
  panelTitles: Messages['panel']['titles'];
}

/**
 * Создаёт панели рабочего пространства с логикой переключения, зависящей от брейкпоинта экрана.
 */
export const createWorkspacePanels = ({
  panelStyle,
  directions,
  panelTitles,
  currentBreakpoint,
  isOpenSettings,
  isOpenQueue,
  isOpenLogs,
  isOpenChat,
  setIsOpenSettings,
  setIsOpenLogs,
  setIsOpenQueue,
  setIsOpenChat,
}: CreateWorkspacePanelProps) => {
  const isOpen: Record<PanelKey, boolean> = {
    settings: isOpenSettings,
    queue: isOpenQueue,
    logs: isOpenLogs,
    chat: isOpenChat,
  }

  const setOpen: Record<PanelKey, (isOpen: boolean) => void> = {
    settings: setIsOpenSettings,
    queue: setIsOpenQueue,
    logs: setIsOpenLogs,
    chat: setIsOpenChat,
  }

  const toggle = (target: PanelKey) => resolvePanelToggle({ currentBreakpoint, target, isOpen, setOpen })

  const toggleSettings = () => toggle('settings')
  const toggleLogs = () => toggle('logs')
  const toggleQueue = () => toggle('queue')
  const toggleChat = () => toggle('chat')

  const settingsPanel = (
    <CollapsiblePanel
      className={panelStyle}
      direction={directions.settings}
      isOpen={isOpenSettings}
      onToggle={toggleSettings}
      title={panelTitles.settings}
    >
      <ErrorBoundary compact label={panelTitles.settings}>
        <Suspense fallback={null}>
          <QueueSettingsPanel />
        </Suspense>
      </ErrorBoundary>
    </CollapsiblePanel>
  )

  const logsPanel = (
    <CollapsiblePanel
      className={panelStyle}
      direction={directions.logs}
      isOpen={isOpenLogs}
      onToggle={toggleLogs}
      title={panelTitles.logs}
    >
      <ErrorBoundary compact label={panelTitles.logs}>
        <Suspense fallback={null}>
          <QueueLogsPanel />
        </Suspense>
      </ErrorBoundary>
    </CollapsiblePanel>
  )

  const queuePanel = (
    <CollapsiblePanel
      className={panelStyle}
      direction={directions.queue}
      isOpen={isOpenQueue}
      onToggle={toggleQueue}
      title={panelTitles.queue}
    >
      <ErrorBoundary compact label={panelTitles.queue}>
        <Suspense fallback={null}>
          <QueuePanel />
        </Suspense>
      </ErrorBoundary>
    </CollapsiblePanel>
  )

  const chatPanel = (
    <CollapsiblePanel
      className={panelStyle}
      direction={directions.chat}
      isOpen={isOpenChat}
      onToggle={toggleChat}
      title={panelTitles.chat}
    >
      <ErrorBoundary compact label={panelTitles.chat}>
        <Suspense fallback={null}>
          <TwitchChat />
        </Suspense>
      </ErrorBoundary>
    </CollapsiblePanel>
  )

  return { settingsPanel, logsPanel, queuePanel, chatPanel }
}
