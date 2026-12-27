import { type FC } from 'react'
import { LuSparkles } from 'react-icons/lu'
import { useAnimatedBackground } from '../hooks/useAnimatedBackground.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'
import {
  HEADER_MENU_ITEM_BADGE_CLASS,
  HEADER_MENU_ITEM_NEUTRAL_CLASS,
} from '../../../constants/header-menu.constants.ts'

/**
 * Переключатель анимированного фона в меню шапки.
 */
export const AnimatedBackgroundToggle: FC = () => {
  const { isEnabled, setIsEnabled } = useAnimatedBackground()
  const { messages } = useLocale()

  return (
    <button
      aria-pressed={isEnabled}
      className={HEADER_MENU_ITEM_NEUTRAL_CLASS}
      onClick={() => setIsEnabled(prev => !prev)}
      type="button"
    >
      <span className="flex items-center gap-2 text-sm">
        <LuSparkles className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium">{messages.animatedBackground.label}</span>
      </span>

      <span className={HEADER_MENU_ITEM_BADGE_CLASS}>
        <span>{isEnabled ? messages.animatedBackground.on : messages.animatedBackground.off}</span>
      </span>
    </button>
  )
}
