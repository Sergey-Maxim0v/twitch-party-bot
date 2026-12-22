import { useCallback, useState } from 'react'
import { AUTH_STORAGE_KEYS } from '../../../constants/storage.constants.ts'
import { TWITCH_AUTH_UI_MESSAGES, TWITCH_CHANNEL_ERRORS } from '../../../constants/auth.constants.ts'
import { validateChannelName } from '../utils/validateChannelName.ts'
import { parseActiveChannel } from '../utils/parseActiveChannel.ts'
import { useLocalStorage } from '../../../hooks/useLocalStorage.ts'

/**
 * Управляет выбранным каналом чата и состоянием модального окна его выбора.
 * Окно открывается только по действию пользователя; некорректное значение
 * из хранилища сбрасывается и показывает предупреждение при открытии окна.
 *
 * @param sessionLogin - Логин авторизованного пользователя.
 * @returns Выбранный канал, состояние модального окна и обработчики выбора.
 */
export const useTwitchChannelState = (sessionLogin: string | undefined) => {
  const [activeChannel, setActiveChannel, hasInvalidStoredChannel] = useLocalStorage<string | null>(
    AUTH_STORAGE_KEYS.ACTIVE_CHANNEL,
    null,
    { sanitize: parseActiveChannel },
  )

  const [isChannelModalOpen, setIsChannelModalOpen] = useState<boolean>(false)
  const [channelError, setChannelError] = useState<string | null>(null)
  const visibleChannelError = channelError ?? (hasInvalidStoredChannel ? TWITCH_CHANNEL_ERRORS.STORED_INVALID : null)

  const openChannelModal = useCallback(() => {
    setChannelError(null)
    setIsChannelModalOpen(true)
  }, [])

  const closeChannelModal = useCallback(() => {
    setChannelError(null)
    // Сброс некорректного значения из хранилища не даёт окну открыться повторно.
    if (hasInvalidStoredChannel) {
      setActiveChannel(null)
    }
    setIsChannelModalOpen(false)
  }, [hasInvalidStoredChannel, setActiveChannel])

  const applyChannel = useCallback((channel: string | null) => {
    setChannelError(null)
    setActiveChannel(channel)
    setIsChannelModalOpen(false)
  }, [setActiveChannel])

  const selectOwnChannel = useCallback(() => {
    if (!sessionLogin) {
      setChannelError(TWITCH_AUTH_UI_MESSAGES.SESSION_NOT_FOUND)
      return
    }

    applyChannel(sessionLogin.toLowerCase())
  }, [sessionLogin, applyChannel])

  const selectCustomChannel = useCallback((channelName: string) => {
    const trimmed = channelName.trim().toLowerCase()

    if (!trimmed) {
      setChannelError(TWITCH_CHANNEL_ERRORS.EMPTY)
      return
    }

    if (!validateChannelName(trimmed)) {
      setChannelError(TWITCH_CHANNEL_ERRORS.INVALID)
      return
    }

    applyChannel(trimmed)
  }, [applyChannel])

  const resetChannel = useCallback(() => {
    applyChannel(null)
  }, [applyChannel])

  return {
    activeChannel,
    setActiveChannel,
    hasSelectedChannel: !!activeChannel,
    isChannelModalOpen,
    openChannelModal,
    closeChannelModal,
    selectOwnChannel,
    selectCustomChannel,
    resetChannel,
    channelError: visibleChannelError,
  }
}
