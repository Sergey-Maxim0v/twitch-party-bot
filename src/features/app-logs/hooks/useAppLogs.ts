import { useContext } from 'react'
import { AppLogsContext, type AppLogsContextValue } from '../context/AppLogsInstance.ts'
import { getMessages } from '../../locale/store/localeStore.ts'

/**
 * Хук для безопасного доступа к контексту логов приложения (чтение, запись, очистка).
 */
export const useAppLogs = (): AppLogsContextValue => {
  const context = useContext(AppLogsContext)

  if (!context) {
    throw new Error(getMessages().error.provider.appLogs)
  }

  return context
}
