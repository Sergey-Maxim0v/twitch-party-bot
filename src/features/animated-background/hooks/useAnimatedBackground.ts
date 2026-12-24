import { useContext } from 'react'
import { type AnimatedBackgroundContextType, AnimatedBackgroundContext } from '../context/AnimatedBackgroundInstance.ts'

/**
 * Возвращает состояние анимированного фона и функцию для его переключения.
 *
 * @throws {Error} Если хук вызван вне `AnimatedBackgroundProvider`.
 */
export const useAnimatedBackground = (): AnimatedBackgroundContextType => {
  const context = useContext(AnimatedBackgroundContext)

  if (context === undefined) {
    throw new Error('useAnimatedBackground must be used within an AnimatedBackgroundProvider')
  }

  return context
}
