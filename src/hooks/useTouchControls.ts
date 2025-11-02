import { useEffect, useRef } from 'react'
import type { Direction } from '../types/game.types'

interface UseTouchControlsProps {
  gameStarted: boolean
  gameOver: boolean
  direction: Direction
  setGameStarted: (started: boolean) => void
  setNextDirection: React.Dispatch<React.SetStateAction<Direction>>
  elementRef?: React.RefObject<HTMLElement>
}

export function useTouchControls({
  gameStarted,
  gameOver,
  direction,
  setGameStarted,
  setNextDirection,
  elementRef
}: UseTouchControlsProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const element = elementRef?.current || document

    const handleTouchStart = (e: TouchEvent) => {
      if (!gameStarted && !gameOver) {
        setGameStarted(true)
      }

      const touch = e.touches[0]
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY
      }
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || gameOver) return

      const touch = e.changedTouches[0]
      const deltaX = touch.clientX - touchStartRef.current.x
      const deltaY = touch.clientY - touchStartRef.current.y

      const minSwipeDistance = 30 // Minimum swipe distance in pixels

      // Determine swipe direction
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (Math.abs(deltaX) > minSwipeDistance) {
          if (deltaX > 0 && direction !== 'LEFT') {
            setNextDirection('RIGHT')
          } else if (deltaX < 0 && direction !== 'RIGHT') {
            setNextDirection('LEFT')
          }
        }
      } else {
        // Vertical swipe
        if (Math.abs(deltaY) > minSwipeDistance) {
          if (deltaY > 0 && direction !== 'UP') {
            setNextDirection('DOWN')
          } else if (deltaY < 0 && direction !== 'DOWN') {
            setNextDirection('UP')
          }
        }
      }

      touchStartRef.current = null
    }

    const target = element as any
    target.addEventListener('touchstart', handleTouchStart, { passive: true })
    target.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      target.removeEventListener('touchstart', handleTouchStart)
      target.removeEventListener('touchend', handleTouchEnd)
    }
  }, [gameStarted, gameOver, direction, setGameStarted, setNextDirection, elementRef])
}
