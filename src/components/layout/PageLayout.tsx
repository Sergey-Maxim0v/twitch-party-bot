import { type FC } from 'react'
import { Header } from './header/Header.tsx'
import { AnimatedBubblesBackground } from '../../features/animated-background/components/AnimatedBubblesBackground.tsx'
import { SessionExpiredModal } from './SessionExpiredModal.tsx'
import { UpdateToast } from '../../features/pwa/components/UpdateToast.tsx'
import { AuthModal } from '../../features/auth/components/AuthModal.tsx'
import { ChannelSelectModal } from '../../features/auth/components/ChannelSelectModal.tsx'
import { useAnimatedBackground } from '../../features/animated-background/hooks/useAnimatedBackground.ts'
import type { ChildrenProps } from '../../types/common.types.ts'

/**
 * Общий каркас страницы: опциональный анимированный фон, шапка, уведомление об обновлении,
 * область контента и модальные окна авторизации и истечения сессии.
 */
export const PageLayout: FC<ChildrenProps> = ({ children }) => {
  const { isEnabled } = useAnimatedBackground()

  return (
    <div
      className="h-screen w-screen flex flex-col bg-base-100 text-base-content antialiased transition-colors duration-200"
    >
      {isEnabled && <AnimatedBubblesBackground />}

      <Header />

      <UpdateToast />

      <main className="relative z-10 flex-1 w-full overflow-hidden flex flex-col">
        {children}
      </main>

      <AuthModal />
      <ChannelSelectModal />
      <SessionExpiredModal />
    </div>
  )
}
