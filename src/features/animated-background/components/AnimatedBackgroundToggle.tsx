import { type FC } from 'react'
import { LuSparkles } from 'react-icons/lu'
import { useAnimatedBackground } from '../hooks/useAnimatedBackground.ts'
import { ANIMATED_BACKGROUND_MENU } from '../constants.ts'

/**
 * Переключатель анимированного фона в меню шапки.
 */
export const AnimatedBackgroundToggle: FC = () => {
  const { isEnabled, setIsEnabled } = useAnimatedBackground()

  return (
    <button
      aria-pressed={isEnabled}
      className="flex items-center justify-between w-full px-3 py-2.5 hover:bg-base-100 active:bg-primary active:text-primary-content rounded-lg transition-colors select-none text-left"
      onClick={() => setIsEnabled(prev => !prev)}
      type="button"
    >
      <span className="flex items-center gap-2 text-sm">
        <LuSparkles className="text-base text-primary shrink-0" />
        <span className="opacity-60 font-medium">{ANIMATED_BACKGROUND_MENU.LABEL}</span>
      </span>

      <span className="badge badge-sm font-medium opacity-70 flex items-center gap-1 text-xs shrink-0">
        <span>{isEnabled ? ANIMATED_BACKGROUND_MENU.ON : ANIMATED_BACKGROUND_MENU.OFF}</span>
      </span>
    </button>
  )
}
