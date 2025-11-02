import { useState, useEffect, useCallback, useMemo } from 'react'
import type { Position, Direction } from './types/game.types'
import { Header, GameBoard, ScorePanel, ControlsPanel, SEO, MobileControls } from './components'
import { useGameLoop, useKeyboardControls, useTouchControls } from './hooks'
import { generateFood, checkCollision } from './utils/gameHelpers'
import './App.css'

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

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('snakeHighScore')
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore))
    }
  }, [])

  // Memoize callbacks to prevent unnecessary re-renders
  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 15, y: 15 })
    setDirection('RIGHT')
    setNextDirection('RIGHT')
    setGameOver(false)
    setGameStarted(false)
    setScore(0)
    setIsPaused(false)
  }, [])

  const startGame = useCallback(() => {
    if (!gameStarted) {
      setGameStarted(true)
    }
  }, [gameStarted])

  // Memoize game statistics
  const gameStats = useMemo(() => ({
    score,
    highScore,
    snakeLength: snake.length
  }), [score, highScore, snake.length])

  // Use custom hooks
  useGameLoop({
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
  })

  useKeyboardControls({
    gameStarted,
    gameOver,
    direction,
    setGameStarted,
    setNextDirection,
    setIsPaused,
    resetGame
  })

  useTouchControls({
    gameStarted,
    gameOver,
    direction,
    setGameStarted,
    setNextDirection
  })

  return (
    <>
      <SEO />
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center p-3 sm:p-4 md:p-6 pb-24 lg:pb-6">
        <div className="w-full max-w-7xl">
          <Header />

        <div className="flex flex-col xl:flex-row gap-4 md:gap-6 items-center xl:items-start justify-center">
          {/* Game Board */}
          <div className="w-full flex justify-center max-w-xl xl:max-w-none">
            <GameBoard
              snake={snake}
              food={food}
              gameStarted={gameStarted}
              gameOver={gameOver}
              isPaused={isPaused}
              score={score}
              highScore={highScore}
              onStartGame={startGame}
              onResetGame={resetGame}
            />
          </div>

          {/* Side Panel */}
          <aside className="w-full xl:w-80 max-w-md xl:max-w-none">
            <ScorePanel 
              score={gameStats.score}
              highScore={gameStats.highScore}
              snakeLength={gameStats.snakeLength}
            />
            <ControlsPanel />
          </aside>
        </div>

        {/* Footer2 */}
        <footer className="mt-8 text-center">
          <p className="text-zinc-400 text-xs">
            Built with React & Tailwind CSS
          </p>
        </footer>
      </div>
    </main>

    {/* Mobile Controls */}
    <MobileControls
      direction={direction}
      gameStarted={gameStarted}
      gameOver={gameOver}
      onDirectionChange={setNextDirection}
    />
    </>
  )
}

export default App