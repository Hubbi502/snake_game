import { useState, useEffect, useCallback, useRef } from 'react'
import './App.css'

type Position = {
  x: number
  y: number
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

const GRID_SIZE = 20
const CELL_SIZE = 25
const INITIAL_SPEED = 150
const SPEED_INCREMENT = 5

function App() {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }])
  const [food, setFood] = useState<Position>({ x: 15, y: 15 })
  const [direction, setDirection] = useState<Direction>('RIGHT')
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT')
  const [gameOver, setGameOver] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const gameLoopRef = useRef<number | undefined>(undefined)

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('snakeHighScore')
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore))
    }
  }, [])

  // Generate random food position
  const generateFood = useCallback((currentSnake: Position[]): Position => {
    let newFood: Position
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      }
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y))
    return newFood
  }, [])

  // Check collision
  const checkCollision = useCallback((head: Position, body: Position[]): boolean => {
    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true
    }
    // Self collision
    return body.some(segment => segment.x === head.x && segment.y === head.y)
  }, [])

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
      return
    }

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 5) * SPEED_INCREMENT)
    let lastTime = 0

    const gameLoop = (currentTime: number) => {
      if (currentTime - lastTime < speed) {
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
  }, [gameStarted, gameOver, isPaused, nextDirection, food, score, highScore, checkCollision, generateFood])

  // Handle keyboard input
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
  }, [gameStarted, gameOver, direction])

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 15, y: 15 })
    setDirection('RIGHT')
    setNextDirection('RIGHT')
    setGameOver(false)
    setGameStarted(false)
    setScore(0)
    setIsPaused(false)
  }

  const startGame = () => {
    if (!gameStarted) {
      setGameStarted(true)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-light text-zinc-900 mb-2 tracking-wide">
            Snake
          </h1>
          <p className="text-zinc-500 text-sm">Classic game reimagined</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
          {/* Game Board */}
          <div className="relative">
            <div 
              className="bg-white rounded-lg shadow-lg p-4 border border-zinc-200"
              style={{ 
                width: GRID_SIZE * CELL_SIZE + 32,
                height: GRID_SIZE * CELL_SIZE + 32 
              }}
            >
              <div 
                className="relative bg-zinc-50 rounded overflow-hidden"
                style={{ 
                  width: GRID_SIZE * CELL_SIZE, 
                  height: GRID_SIZE * CELL_SIZE,
                  backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)',
                  backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
                }}
              >
                {/* Food */}
                <div
                  className="absolute transition-all duration-100 rounded-sm bg-zinc-900"
                  style={{
                    left: food.x * CELL_SIZE + 3,
                    top: food.y * CELL_SIZE + 3,
                    width: CELL_SIZE - 6,
                    height: CELL_SIZE - 6,
                  }}
                />

                {/* Snake */}
                {snake.map((segment, index) => (
                  <div
                    key={index}
                    className="absolute transition-all duration-75 rounded-sm"
                    style={{
                      left: segment.x * CELL_SIZE + 2,
                      top: segment.y * CELL_SIZE + 2,
                      width: CELL_SIZE - 4,
                      height: CELL_SIZE - 4,
                      backgroundColor: index === 0 
                        ? '#18181b' 
                        : `rgba(24, 24, 27, ${Math.max(0.3, 1 - index * 0.015)})`,
                      zIndex: snake.length - index
                    }}
                  />
                ))}

                {/* Overlays */}
                {!gameStarted && !gameOver && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <button
                        onClick={startGame}
                        className="px-8 py-3 bg-zinc-900 text-white font-medium text-lg rounded hover:bg-zinc-800 transition-colors duration-200"
                      >
                        Start Game
                      </button>
                      <p className="text-zinc-500 mt-4 text-xs">Use arrow keys or WASD to play</p>
                    </div>
                  </div>
                )}

                {isPaused && !gameOver && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <h2 className="text-3xl font-light text-zinc-900 mb-2">Paused</h2>
                      <p className="text-zinc-500 text-sm">Press SPACE to continue</p>
                    </div>
                  </div>
                )}

                {gameOver && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <h2 className="text-4xl font-light text-zinc-900 mb-4">Game Over</h2>
                      <p className="text-zinc-700 text-xl mb-6">Score: {score}</p>
                      {score === highScore && score > 0 && (
                        <p className="text-zinc-600 text-sm mb-4">New High Score</p>
                      )}
                      <button
                        onClick={resetGame}
                        className="px-8 py-3 bg-zinc-900 text-white font-medium text-lg rounded hover:bg-zinc-800 transition-colors duration-200"
                      >
                        Play Again
                      </button>
                      <p className="text-zinc-500 mt-4 text-xs">Or press ENTER</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="shrink-0 w-full lg:w-72">
            {/* Score Panel */}
            <div className="bg-white rounded-lg shadow-lg p-6 border border-zinc-200 mb-6">
              <div className="space-y-4">
                <div className="pb-4 border-b border-zinc-200">
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Score</p>
                  <p className="text-4xl font-light text-zinc-900">{score}</p>
                </div>
                <div className="pb-4 border-b border-zinc-200">
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Best</p>
                  <p className="text-2xl font-light text-zinc-700">{highScore}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Length</p>
                  <p className="text-2xl font-light text-zinc-700">{snake.length}</p>
                </div>
              </div>
            </div>

            {/* Controls Panel */}
            <div className="bg-white rounded-lg shadow-lg p-6 border border-zinc-200">
              <h3 className="text-lg font-medium text-zinc-900 mb-4">Controls</h3>
              <div className="space-y-3 text-zinc-600 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-zinc-400 mt-0.5">↑↓←→</span>
                  <div>
                    <p className="font-medium text-zinc-900">Arrow Keys / WASD</p>
                    <p className="text-xs text-zinc-500">Move the snake</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-zinc-400 mt-0.5">⎵</span>
                  <div>
                    <p className="font-medium text-zinc-900">Space</p>
                    <p className="text-xs text-zinc-500">Pause / Resume</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-zinc-400 mt-0.5">↵</span>
                  <div>
                    <p className="font-medium text-zinc-900">Enter</p>
                    <p className="text-xs text-zinc-500">Restart game</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-zinc-200">
                <h4 className="font-medium text-zinc-900 mb-3 text-sm">How to Play</h4>
                <ul className="text-xs text-zinc-600 space-y-2 leading-relaxed">
                  <li>• Collect food to grow longer</li>
                  <li>• Avoid hitting walls or yourself</li>
                  <li>• Game speeds up as you progress</li>
                </ul>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  )
}

export default App