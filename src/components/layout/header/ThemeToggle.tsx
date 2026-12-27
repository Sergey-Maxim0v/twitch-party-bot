import { type FC, useCallback } from 'react'
import { LuSunMoon, LuPalette } from 'react-icons/lu'
import { useTheme } from '../../../hooks/useTheme.ts'
import type { ThemeMode } from '../../../hooks/types/theme.types.ts'
import { THEME_OPTIONS } from '../../../constants/theme.constants.ts'
import { THEME_MODE_ICONS } from '../../../constants/ui.constants.ts'
import { useLocale } from '../../../features/locale/hooks/useLocale.ts'
import {
  HEADER_MENU_ITEM_BADGE_CLASS,
  HEADER_MENU_ITEM_NEUTRAL_CLASS,
} from '../../../constants/header-menu.constants.ts'

/**
 * Переключатель темы оформления, перебирающий доступные темы по кругу.
 */
export const ThemeToggle: FC = () => {
  const { themeMode, setThemeMode } = useTheme()
  const { messages } = useLocale()

  const toggleTheme = useCallback(() => {
    setThemeMode((prevTheme: ThemeMode) => {
      const currentIndex = THEME_OPTIONS.findIndex(option => option.id === prevTheme)
      if (currentIndex === -1) {
        return THEME_OPTIONS[0].id
      }
      const nextIndex = (currentIndex + 1) % THEME_OPTIONS.length
      return THEME_OPTIONS[nextIndex].id
    })
  }, [setThemeMode])

  const Icon = THEME_MODE_ICONS[themeMode] || LuSunMoon
  const currentOption = THEME_OPTIONS.find(option => option.id === themeMode)

  return (
    <button
      className={HEADER_MENU_ITEM_NEUTRAL_CLASS}
      onClick={toggleTheme}
      type="button"
    >
      <div className="flex items-center gap-2 text-sm">
        <LuPalette className="text-primary text-base shrink-0" />
        <span className="opacity-60 font-medium">{messages.header.theme}</span>
      </div>

      <span className={HEADER_MENU_ITEM_BADGE_CLASS}>
        <Icon className="text-[10px]" />
        <span>{currentOption ? messages.theme[currentOption.id] : messages.header.themeFallback}</span>
      </span>
    </button>
  )
}
