import { type FC, useMemo } from 'react'
import { useLocalStorage } from '../../../hooks/useLocalStorage.ts'
import { ANIMATED_BACKGROUND_STORAGE_KEY } from '../../../constants/storage.constants.ts'
import { DEFAULT_ANIMATED_BACKGROUND_ENABLED } from '../constants.ts'
import type { ChildrenProps } from '../../../types/common.types.ts'
import { AnimatedBackgroundContext } from './AnimatedBackgroundInstance.ts'

/**
 * Провайдер настройки анимированного фона с сохранением выбора в localStorage.
 */
export const AnimatedBackgroundProvider: FC<ChildrenProps> = ({ children }) => {
  const [isEnabled, setIsEnabled] = useLocalStorage<boolean>(
    ANIMATED_BACKGROUND_STORAGE_KEY,
    DEFAULT_ANIMATED_BACKGROUND_ENABLED,
  )

  const value = useMemo(() => ({ isEnabled, setIsEnabled }), [isEnabled, setIsEnabled])

  return (
    <AnimatedBackgroundContext.Provider value={value}>
      {children}
    </AnimatedBackgroundContext.Provider>
  )
}
