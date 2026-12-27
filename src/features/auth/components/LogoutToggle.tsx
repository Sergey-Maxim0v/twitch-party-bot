import { useState, type FC } from 'react'
import { createPortal } from 'react-dom'
import { useAuth } from '../hooks/useAuth'
import { LuLogOut, LuUser } from 'react-icons/lu'
import { Avatar } from '../../../components/Avatar.tsx'
import { LogoutConfirmModal } from './LogoutConfirmModal.tsx'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { HEADER_MENU_ITEM_LOGOUT_CLASS } from '../../../constants/header-menu.constants.ts'

/**
 * Строка меню профиля с данными аккаунта и подтверждением выхода.
 */
export const LogoutToggle: FC = () => {
  const { messages } = useLocale()
  const { session, logout, userDisplayName, userAvatar } = useAuth()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const openConfirm = (): void => {
    setIsConfirmOpen(true)
  }

  const closeConfirm = (): void => {
    setIsConfirmOpen(false)
  }

  const confirmLogout = (): void => {
    setIsConfirmOpen(false)
    logout()
  }

  return (
    <>
      <div
        className={HEADER_MENU_ITEM_LOGOUT_CLASS}
        onClick={openConfirm}
        role="button"
      >
        <div className="flex items-center gap-2 text-sm min-w-0 flex-1 w-0">
          <LuUser className="text-base text-primary shrink-0" />

          <span className="opacity-60 font-medium shrink-0">{messages.header.account}</span>

          <div className="flex items-center gap-1.5 min-w-0 truncate">
            {userAvatar && (
              <Avatar
                alt={userDisplayName || session?.login || messages.auth.logout.avatarAlt}
                src={userAvatar}
              />
            )}
            <span className="font-bold truncate max-w-27.5">
              {userDisplayName || session?.login}
            </span>
          </div>
        </div>

        <span
          className="badge badge-error badge-outline badge-sm font-medium flex items-center gap-1 text-xs shrink-0"
        >
          <LuLogOut className="text-[10px]" />
          <span>{messages.auth.logout.confirm}</span>
        </span>
      </div>

      {isConfirmOpen && createPortal(
        <LogoutConfirmModal onCancel={closeConfirm} onConfirm={confirmLogout} />,
        document.body,
      )}
    </>
  )
}
