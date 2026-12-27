import type { SocketStorage } from '../types.ts'
import { getMessages } from '../../../features/locale/store/localeStore.ts'
import { useContext } from 'react'
import { SocketInstance } from '../context/SocketInstance.ts'

/**
 * Хук для получения контекста сокета.
 */
export const useSocketContext = (): SocketStorage => {
  const context = useContext(SocketInstance)

  if (!context) {
    throw new Error(getMessages().error.provider.socketContext)
  }

  return context
}
