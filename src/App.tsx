import { PageLayout } from './components/layout/PageLayout.tsx'
import { AnimatedBackgroundProvider } from './features/animated-background/context/AnimatedBackgroundProvider.tsx'
import { LocaleProvider } from './features/locale/context/LocaleProvider.tsx'
import { SocketProvider } from './services/socket/context/SocketProvider.tsx'
import { SocketInitializer } from './services/socket/components/SocketInitializer.tsx'
import { StreamerWorkspace } from './components/layout/workspace/StreamerWorkspace.tsx'
import { AuthProvider } from './features/auth/context/AuthProvider.tsx'
import { ChannelInfoProvider } from './features/channel-info/context/ChannelInfoProvider.tsx'
import { AppLogsProvider } from './features/app-logs/context/AppLogsProvider.tsx'
import { QueueSettingsProvider } from './features/queue-settings/context/QueueSettingsProvider.tsx'
import { QueueProvider } from './features/queue/context/QueueProvider.tsx'
import { TwitchChatProvider } from './services/twitch/context/TwitchChatProvider.tsx'
import { QueueNotificationProvider } from './features/queue-notification/context/QueueNotificationProvider.tsx'
import { PwaInstallProvider } from './features/pwa/context/PwaInstallProvider.tsx'

export const App = () => (
  <SocketProvider>
    <PwaInstallProvider>
      <AuthProvider>
        <SocketInitializer />

        <LocaleProvider>
          <ChannelInfoProvider>
            <AnimatedBackgroundProvider>
              <PageLayout>
                <AppLogsProvider>
                  <QueueSettingsProvider>
                    <TwitchChatProvider>
                      <QueueNotificationProvider>
                        <QueueProvider>
                          <StreamerWorkspace />
                        </QueueProvider>
                      </QueueNotificationProvider>
                    </TwitchChatProvider>
                  </QueueSettingsProvider>
                </AppLogsProvider>
              </PageLayout>
            </AnimatedBackgroundProvider>
          </ChannelInfoProvider>
        </LocaleProvider>
      </AuthProvider>
    </PwaInstallProvider>
  </SocketProvider>
)
