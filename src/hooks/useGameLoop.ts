import { useEffect, useRef } from 'react'
import type { Position, Direction } from '../types/game.types'
import { GAME_SPEED } from '../types/game.types'

interface UseGameLoopProps {
  gameStarted: boolean
  gameOver: boolean
  isPaused: boolean
  nextDirection: Direction
  food: Position
  score: number
  highScore: number
  checkCollision: (head: Position, body: Position[]) => boolean
  generateFood: (currentSnake: Position[]) => Position
  setDirection: (direction: Direction) => void
  setSnake: React.Dispatch<React.SetStateAction<Position[]>>
  setGameOver: (gameOver: boolean) => void
  setScore: React.Dispatch<React.SetStateAction<number>>
  setHighScore: (highScore: number) => void
  setFood: (food: Position) => void
}

export function useGameLoop({
  gameStarted,
  gameOver,
  isPaused,
  nextDirection,
  food,
  score,
  highScore,
  checkCollision,
  generateFood,
  setDirection,
  setSnake,
  setGameOver,
  setScore,
  setHighScore,
  setFood
}: UseGameLoopProps) {
  const gameLoopRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
      return
    }

    let lastTime = 0

    const gameLoop = (currentTime: number) => {
      if (currentTime - lastTime < GAME_SPEED) {
        gameLoopRef.current = requestAnimationFrame(gameLoop)
        return
      }
      lastTime = currentTime

      setDirection(nextDirection)

      setSnake(prevSnake => {
        const head = prevSnake[0]
        let newHead: Position

        switch (nextDirection) {
          case 'UP':
            newHead = { x: head.x, y: head.y - 1 }
            break
          case 'DOWN':
            newHead = { x: head.x, y: head.y + 1 }
            break
          case 'LEFT':
            newHead = { x: head.x - 1, y: head.y }
            break
          case 'RIGHT':
            newHead = { x: head.x + 1, y: head.y }
            break
        }

        // Check collision
        if (checkCollision(newHead, prevSnake)) {
          setGameOver(true)
          if (score > highScore) {
            setHighScore(score)
            localStorage.setItem('snakeHighScore', score.toString())
          }
          return prevSnake
        }

        const newSnake = [newHead, ...prevSnake]

        // Check if food is eaten
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(prev => prev + 10)
          setFood(generateFood(newSnake))
        } else {
          newSnake.pop()
        }

        return newSnake
      })

      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop)

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
    }
  }, [gameStarted, gameOver, isPaused, nextDirection, food, score, highScore, checkCollision, generateFood, setDirection, setSnake, setGameOver, setScore, setHighScore, setFood])
}
