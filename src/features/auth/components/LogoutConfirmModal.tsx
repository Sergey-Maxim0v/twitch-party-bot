import { type FC } from 'react'
import { LuLogOut } from 'react-icons/lu'
import { ConfirmModal, type ConfirmModalHandlers } from '../../../components/ConfirmModal.tsx'
import { useLocale } from '../../locale/hooks/useLocale.ts'

/**
 * Модальное окно подтверждения выхода из аккаунта Twitch.
 */
export const LogoutConfirmModal: FC<ConfirmModalHandlers> = ({ onCancel, onConfirm }) => {
  const { messages } = useLocale()

  return (
    <ConfirmModal
      cancelText={messages.auth.logout.cancel}
      confirmText={messages.auth.logout.confirm}
      description={messages.auth.logout.description}
      icon={<LuLogOut className="text-2xl" />}
      onCancel={onCancel}
      onConfirm={onConfirm}
      title={messages.auth.logout.title}
    />
  )
}
