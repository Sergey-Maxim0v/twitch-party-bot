import { type FC } from 'react'
import { LuShieldAlert } from 'react-icons/lu'
import { FRAME_GUARD_LINK_ATTRS } from '../constants/security.constants.ts'
import { getMessages } from '../features/locale/store/localeStore.ts'

/**
 * Экран блокировки приложения, открытого внутри iframe.
 */
export const FrameBlockedScreen: FC = () => {
  const { frameGuard } = getMessages().security

  return (
    <div className="flex h-screen items-center justify-center bg-base-100 p-6 text-base-content">
      <div className="max-w-md text-center flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-warning/10 flex items-center justify-center text-warning mb-2">
          <LuShieldAlert className="text-4xl" />
        </div>

        <h1 className="text-2xl font-black tracking-tight">
          {frameGuard.title}
        </h1>

        <p className="text-sm text-base-content/60 leading-relaxed max-w-sm">
          {frameGuard.description}
        </p>

        <a
          className="btn btn-primary mt-2"
          href={window.location.href}
          rel={FRAME_GUARD_LINK_ATTRS.REL}
          target={FRAME_GUARD_LINK_ATTRS.TARGET}
        >
          {frameGuard.openInNewTab}
        </a>
      </div>
    </div>
  )
}
