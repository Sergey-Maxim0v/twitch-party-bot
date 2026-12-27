import { type FC } from 'react'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { ConfirmModal, type ConfirmModalHandlers } from '../../../components/ConfirmModal.tsx'

interface QueueClearConfirmModalProps extends ConfirmModalHandlers {
  /** Вопрос подтверждения очистки. */
  title: string;
}

/**
 * Модальное окно подтверждения очистки очереди.
 */
export const QueueClearConfirmModal: FC<QueueClearConfirmModalProps> = ({ onCancel, onConfirm, title }) => {
  const { messages } = useLocale()
  const clearMessages = messages.queue.settings.clear

  return (
    <ConfirmModal
      cancelText={clearMessages.cancel}
      confirmText={clearMessages.confirm}
      description={clearMessages.warning}
      onCancel={onCancel}
      onConfirm={onConfirm}
      title={title}
    />
  )
}
