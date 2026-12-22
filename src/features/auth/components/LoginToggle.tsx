import { type FC } from 'react'
import { LuLogIn, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../hooks/useAuth.ts'

/**
 * Строка меню входа через Twitch в неавторизованном состоянии.
 */
export const LoginToggle: FC = () => {
  const { login } = useAuth()

  return (
    <div
      className="flex items-center justify-between px-3 py-2.5
            hover:bg-primary/10 active:bg-primary active:text-primary-content
            rounded-lg transition-colors select-none"
      onClick={login}
      role="button"
    >
      <div className="flex items-center gap-2 text-sm min-w-0 flex-1 w-0">
        <LuTwitch className="text-base text-primary shrink-0" />
        <span className="font-bold truncate">Войти через Twitch</span>
      </div>

      <span
        className="badge badge-primary badge-outline badge-sm font-medium flex items-center gap-1 text-xs shrink-0"
      >
        <LuLogIn className="text-[10px]" />
        <span>Войти</span>
      </span>
    </div>
  )
}
