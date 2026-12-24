import { type FC, memo, useEffect, useRef } from 'react'

interface CircleConfig {
  maxSize: number;
  maxXY: number;
  minSize: number;
  minXY: number;
  moveInterval: number;
}

interface CircleState {
  scale: number;
  x: number;
  y: number;
}

/** Параметры движения и размера пяти пузырей (совпадают с bg-animated-bubbles). */
const CIRCLES: readonly CircleConfig[] = [
  { maxSize: 60, maxXY: 70, minSize: 30, minXY: -20, moveInterval: 7000 },
  { maxSize: 100, maxXY: 70, minSize: 10, minXY: -20, moveInterval: 7500 },
  { maxSize: 80, maxXY: 70, minSize: 40, minXY: -20, moveInterval: 8500 },
  { maxSize: 80, maxXY: 70, minSize: 40, minXY: 0, moveInterval: 6000 },
  { maxSize: 80, maxXY: 70, minSize: 40, minXY: 0, moveInterval: 6000 },
]

/** Начальные позиции пузырей в % от ширины/высоты экрана (совпадают с CSS). */
const INITIAL_POSITIONS: readonly (readonly [number, number])[] = [
  [-20, -20],
  [0, 100],
  [100, 100],
  [100, 0],
  [100, 100],
]

const SIZE_INTERVAL = 3000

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
  transition: transform var(--move-duration, 7s) ease-in-out, scale 3s ease-in-out;
}

.animated-bubbles__circle_1 { transform: translate3d(-20vw, -20vh, 0); scale: 0.45; --move-duration: 7000ms; }
.animated-bubbles__circle_2 { transform: translate3d(100vw, 0, 0); scale: 0.55; --move-duration: 7500ms; }
.animated-bubbles__circle_3 { transform: translate3d(100vw, 100vh, 0); scale: 0.6; --move-duration: 8500ms; }
.animated-bubbles__circle_4 { transform: translate3d(0, 100vh, 0); scale: 0.6; opacity: 0.3; --move-duration: 6000ms; }
.animated-bubbles__circle_5 { transform: translate3d(100vw, 100vh, 0); scale: 0.6; opacity: 0.5; --move-duration: 6000ms; }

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
 * Общий анимированный фон из плавно перемещающихся и меняющих размер пузырей.
 * Тема берётся из `data-theme` на `<html>` (устанавливается `useTheme`), состояние анимации хранится
 * только в ref — без перерендеров.
 */
export const AnimatedBubblesBackground: FC = memo(() => {
  const circlesRef = useRef<(HTMLDivElement | null)[]>([])
  const statesRef = useRef<CircleState[]>(CIRCLES.map((config, index) => ({
    scale: (config.minSize + config.maxSize) / 200,
    x: INITIAL_POSITIONS[index][0],
    y: INITIAL_POSITIONS[index][1],
  })))

  useEffect(() => {
    let intervals: number[] = []
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const moveCircle = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      statesRef.current[index].x = getRandom(config.minXY, config.maxXY)
      statesRef.current[index].y = getRandom(config.minXY, config.maxXY)
      const { x, y } = statesRef.current[index]
      circle.style.transform = `translate3d(${x}vw, ${y}vh, 0)`
    }

    const resizeCircle = (circle: HTMLDivElement, config: CircleConfig, index: number) => {
      statesRef.current[index].scale = getRandom(config.minSize, config.maxSize) / 100
      circle.style.scale = `${statesRef.current[index].scale}`
    }

    const stop = () => {
      intervals.forEach(id => window.clearInterval(id))
      intervals = []
    }

    const start = () => {
      if (intervals.length > 0 || document.hidden || motionQuery.matches) return

      CIRCLES.forEach((config, index) => {
        const circle = circlesRef.current[index]
        if (!circle) return

        intervals.push(window.setInterval(() => moveCircle(circle, config, index), config.moveInterval))
        intervals.push(window.setInterval(() => resizeCircle(circle, config, index), SIZE_INTERVAL))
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

    CIRCLES.forEach((config, index) => {
      const circle = circlesRef.current[index]
      if (!circle) return

      moveCircle(circle, config, index)
      resizeCircle(circle, config, index)
    })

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
