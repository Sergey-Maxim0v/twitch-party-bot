import { type FC, memo, useEffect, useRef } from 'react'

interface CircleConfig {
  maxSize: number;
  maxXY: number;
  minSize: number;
  minXY: number;
  moveDuration: number;
  sizeInterval: number;
}

interface CircleState {
  scale: number;
  x: number;
  y: number;
}

/**
 * Параметры движения и размера пяти пузырей.
 * Диапазон позиции покрывает весь экран (с запасом под размер круга 100vh).
 * Интервалы разные, чтобы круги не останавливались синхронно.
 */
const CIRCLES: readonly CircleConfig[] = [
  { maxSize: 60, minSize: 30, minXY: -10, maxXY: 90, moveDuration: 9000, sizeInterval: 3000 },
  { maxSize: 100, minSize: 10, minXY: -10, maxXY: 90, moveDuration: 11200, sizeInterval: 3500 },
  { maxSize: 80, minSize: 40, minXY: -10, maxXY: 90, moveDuration: 13400, sizeInterval: 4000 },
  { maxSize: 80, minSize: 40, minXY: -10, maxXY: 90, moveDuration: 15600, sizeInterval: 4500 },
  { maxSize: 80, minSize: 40, minXY: -10, maxXY: 90, moveDuration: 17800, sizeInterval: 5000 },
]

const CONTAINER_STYLES = `
.animated-bubbles {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background: #ffffff;
  transition: background-color 0.2s ease;
  pointer-events: none;
}
`

const CIRCLE_STYLES = `
.animated-bubbles__circle {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vh;
  height: 100vh;
  transform-origin: 0 0;
  border-radius: 50%;
  opacity: 0.9;
  will-change: transform, scale;
  transition: transform var(--move-duration, 10s) ease-in-out, scale var(--size-duration, 4s) ease-in-out;
}

.animated-bubbles__circle_1 { transform: translate3d(10vw, 15vh, 0); scale: 0.45; --move-duration: 9000ms; --size-duration: 3000ms; }
.animated-bubbles__circle_2 { transform: translate3d(70vw, 10vh, 0); scale: 0.55; --move-duration: 11200ms; --size-duration: 3500ms; }
.animated-bubbles__circle_3 { transform: translate3d(60vw, 75vh, 0); scale: 0.6; --move-duration: 13400ms; --size-duration: 4000ms; }
.animated-bubbles__circle_4 { transform: translate3d(15vw, 70vh, 0); scale: 0.6; opacity: 0.3; --move-duration: 15600ms; --size-duration: 4500ms; }
.animated-bubbles__circle_5 { transform: translate3d(40vw, 35vh, 0); scale: 0.6; opacity: 0.5; --move-duration: 17800ms; --size-duration: 5000ms; }

@media (prefers-reduced-motion: reduce) {
  .animated-bubbles__circle { transition: none; }
}
`

const LIGHT_THEME_STYLES = `
.animated-bubbles__circle_1 {
  background: radial-gradient(rgba(175, 145, 240, 1), rgba(0, 0, 0, 0)); /* Лавандовый */
}
.animated-bubbles__circle_2 {
  background: radial-gradient(rgba(110, 205, 240, 1), rgba(0, 0, 0, 0)); /* Голубой */
}
.animated-bubbles__circle_3 {
  background: radial-gradient(rgba(235, 130, 185, 1), rgba(0, 0, 0, 0)); /* Розовый */
}
.animated-bubbles__circle_4 { background-color: rgba(255, 255, 255, 1); }
.animated-bubbles__circle_5 { background-color: rgba(255, 255, 255, 1); }
`

const DARK_THEME_STYLES = `
:root[data-theme="dim"] .animated-bubbles { background: #000000; }
:root[data-theme="dim"] .animated-bubbles__circle_1 {
  background: radial-gradient(rgba(115, 20, 210, .28), rgba(115, 20, 210, 0));
}
:root[data-theme="dim"] .animated-bubbles__circle_2 {
  background: radial-gradient(rgba(20, 110, 245, .28), rgba(20, 110, 245, 0));
}
:root[data-theme="dim"] .animated-bubbles__circle_3 {
  background: radial-gradient(rgba(0, 140, 90, .28), rgba(0, 140, 90, 0));
}
:root[data-theme="dim"] .animated-bubbles__circle_4 { background-color: rgba(0, 0, 0, 0.7); }
:root[data-theme="dim"] .animated-bubbles__circle_5 { background-color: rgba(0, 0, 0, 0.7); }
`

const BUBBLES_STYLES = `${CONTAINER_STYLES}${CIRCLE_STYLES}${LIGHT_THEME_STYLES}${DARK_THEME_STYLES}`

const getRandom = (min: number, max: number): number => Math.random() * (max - min) + min

/**
 * Подбирает длительность так, чтобы в один момент завершалось не больше двух анимаций.
 * Это предотвращает синхронные "остановки" кругов.
 */
const reserveDuration = (
  stopTimes: number[],
  baseMs: number,
  stepMs = 500,
  maxExtraMs = 10000,
): number => {
  const now = performance.now()
  const collisionWindowMs = 450

  let bestDuration = baseMs
  let bestStopAt = now + baseMs
  let bestCollisions = Number.POSITIVE_INFINITY

  for (let extra = 0; extra <= maxExtraMs; extra += stepMs) {
    const duration = baseMs + extra
    const stopAt = now + duration
    const collisions = stopTimes.filter(time => Math.abs(time - stopAt) < collisionWindowMs).length

    if (collisions < bestCollisions) {
      bestCollisions = collisions
      bestDuration = duration
      bestStopAt = stopAt
    }

    if (collisions < 2) {
      stopTimes.push(stopAt)
      const cutoff = now - 5000
      for (let index = stopTimes.length - 1; index >= 0; index -= 1) {
        if (stopTimes[index] < cutoff) stopTimes.splice(index, 1)
      }
      return duration
    }
  }

  stopTimes.push(bestStopAt)
  const cutoff = now - 5000
  for (let index = stopTimes.length - 1; index >= 0; index -= 1) {
    if (stopTimes[index] < cutoff) stopTimes.splice(index, 1)
  }
  return bestDuration
}

/**
 * Общий анимированный фон из плавно перемещающихся и меняющих размер пузырей.
 * Тема берётся из `data-theme` на `<html>` (устанавливается `useTheme`), состояние анимации хранится
 * только в ref — без перерендеров.
 */
export const AnimatedBubblesBackground: FC = memo(() => {
  const circlesRef = useRef<(HTMLDivElement | null)[]>([])
  const statesRef = useRef<CircleState[]>(CIRCLES.map(config => ({
    scale: (config.minSize + config.maxSize) / 200,
    x: getRandom(config.minXY, config.maxXY),
    y: getRandom(config.minXY, config.maxXY),
  })))

  useEffect(() => {
    // В Set хранятся только активные таймеры: ID удаляется при срабатывании,
    // чтобы не накапливаться при каждом перепланировании движения/размера.
    const timeouts = new Set<number>()
    const stopTimes: number[] = []
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const schedule = (callback: () => void, delay: number) => {
      const timeoutId = window.setTimeout(() => {
        timeouts.delete(timeoutId)
        callback()
      }, delay)
      timeouts.add(timeoutId)
    }

    const applyPosition = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      // Случайная точка по всему экрану (диапазон покрывает viewport с запасом под размер круга).
      statesRef.current[index].x = getRandom(config.minXY, config.maxXY)
      statesRef.current[index].y = getRandom(config.minXY, config.maxXY)
      const { x, y } = statesRef.current[index]
      circle.style.transform = `translate3d(${x}vw, ${y}vh, 0)`
    }

    const applySize = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      statesRef.current[index].scale = getRandom(config.minSize, config.maxSize) / 100
      circle.style.scale = `${statesRef.current[index].scale}`
    }

    const scheduleMove = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      // Резервируем время остановки: одновременно могут остановиться не более 2 кругов.
      const duration = reserveDuration(stopTimes, config.moveDuration, 700)
      circle.style.setProperty('--move-duration', `${duration}ms`)
      applyPosition(circle, config, index)
      schedule(() => scheduleMove(circle, config, index), duration)
    }

    const scheduleResize = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      // Размер меняется с интервалом 3..5 сек (шаг 0.5 сек), с разнесением остановок.
      const maxExtraMs = Math.max(0, 5000 - config.sizeInterval)
      const duration = reserveDuration(stopTimes, config.sizeInterval, 500, maxExtraMs)
      circle.style.setProperty('--size-duration', `${duration}ms`)
      applySize(circle, config, index)
      schedule(() => scheduleResize(circle, config, index), duration)
    }

    const stop = () => {
      timeouts.forEach(timeoutId => window.clearTimeout(timeoutId))
      timeouts.clear()
      stopTimes.length = 0
    }

    const start = () => {
      if (timeouts.size > 0 || document.hidden || motionQuery.matches) return

      CIRCLES.forEach((config, index) => {
        const circle = circlesRef.current[index]
        if (!circle) return

        // Начальная расстановка без анимации: случайно по всему экрану, без "кучки".
        const previousTransition = circle.style.transition
        circle.style.transition = 'none'
        applyPosition(circle, config, index)
        applySize(circle, config, index)
        // Принудительно применяем стили до включения transition.
        circle.getBoundingClientRect()
        circle.style.transition = previousTransition

        // Разные стартовые задержки, чтобы переключения не совпадали.
        const initialMoveDelay = 600 + index * 1300
        const initialSizeDelay = 400 + index * 700

        schedule(() => {
          scheduleMove(circle, config, index)
        }, initialMoveDelay)

        schedule(() => {
          scheduleResize(circle, config, index)
        }, initialSizeDelay)
      })
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stop()
      else start()
    }

    const handleMotionChange = () => {
      stop()
      start()
    }

    start()

    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionQuery.removeEventListener('change', handleMotionChange)
      stop()
    }
  }, [])

  return (
    <>
      <style>{BUBBLES_STYLES}</style>
      <div
        aria-hidden="true"
        className="animated-bubbles"
      >
        {CIRCLES.map((_, index) => (
          <div
            className={`animated-bubbles__circle animated-bubbles__circle_${index + 1}`}
            key={index}
            ref={element => {
              circlesRef.current[index] = element
            }}
          />
        ))}
      </div>
    </>
  )
})
