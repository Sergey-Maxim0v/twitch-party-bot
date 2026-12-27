import { type FC } from 'react'
import { LuLogIn, LuTwitch } from 'react-icons/lu'
import { useAuth } from '../hooks/useAuth.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import { HEADER_MENU_ITEM_LOGIN_CLASS } from '../../../constants/header-menu.constants.ts'

/**
 * Строка меню входа через Twitch в неавторизованном состоянии.
 */
export const LoginToggle: FC = () => {
  const { messages } = useLocale()
  const { login } = useAuth()

  return (
    <div
      className={HEADER_MENU_ITEM_LOGIN_CLASS}
      onClick={login}
      role="button"
    >
      <div className="flex items-center gap-2 text-sm min-w-0 flex-1 w-0">
        <LuTwitch className="text-base text-primary shrink-0" />
        <span className="font-bold truncate">{messages.auth.login.viaTwitch}</span>
      </div>

      <span
        className="badge badge-primary badge-outline badge-sm font-medium flex items-center gap-1 text-xs shrink-0"
      >
        <LuLogIn className="text-[10px]" />
        <span>{messages.auth.login.action}</span>
      </span>
    </div>
  )
}
