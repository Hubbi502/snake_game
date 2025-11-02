import { useEffect } from 'react'
import type { Direction } from '../types/game.types'

interface UseKeyboardControlsProps {
  gameStarted: boolean
  gameOver: boolean
  direction: Direction
  setGameStarted: (started: boolean) => void
  setNextDirection: React.Dispatch<React.SetStateAction<Direction>>
  setIsPaused: React.Dispatch<React.SetStateAction<boolean>>
  resetGame: () => void
}

export function useKeyboardControls({
  gameStarted,
  gameOver,
  direction,
  setGameStarted,
  setNextDirection,
  setIsPaused,
  resetGame
}: UseKeyboardControlsProps) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameStarted && !gameOver) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
          setGameStarted(true)
        }
      }

      if (e.key === ' ') {
        e.preventDefault()
        if (gameStarted && !gameOver) {
          setIsPaused(prev => !prev)
        }
      }

      if (gameOver && e.key === 'Enter') {
        resetGame()
        return
      }

      setNextDirection(prev => {
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            return direction !== 'DOWN' ? 'UP' : prev
          case 'ArrowDown':
          case 's':
          case 'S':
            return direction !== 'UP' ? 'DOWN' : prev
          case 'ArrowLeft':
          case 'a':
          case 'A':
            return direction !== 'RIGHT' ? 'LEFT' : prev
          case 'ArrowRight':
          case 'd':
          case 'D':
            return direction !== 'LEFT' ? 'RIGHT' : prev
          default:
            return prev
        }
      })
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameStarted, gameOver, direction, setGameStarted, setNextDirection, setIsPaused, resetGame])
}
