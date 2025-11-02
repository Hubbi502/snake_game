import type { Position } from '../types/game.types'
import { GRID_SIZE } from '../types/game.types'

interface GameBoardProps {
  snake: Position[]
  food: Position
  gameStarted: boolean
  gameOver: boolean
  isPaused: boolean
  score: number
  highScore: number
  onStartGame: () => void
  onResetGame: () => void
}

export default function GameBoard({
  snake,
  food,
  gameStarted,
  gameOver,
  isPaused,
  score,
  highScore,
  onStartGame,
  onResetGame
}: GameBoardProps) {
  const cellSize = 100 / GRID_SIZE // Percentage size of each cell

  return (
    <section 
      className="relative inline-block touch-none w-full max-w-[532px]" 
      aria-label="Game board"
      role="application"
    >
      <div 
        className="bg-white rounded-lg shadow-lg p-3 sm:p-4 border border-zinc-200 w-full"
      >
        <div 
          className="relative bg-zinc-50 rounded overflow-hidden w-full"
          style={{ 
            paddingBottom: '100%', // Creates square aspect ratio
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)',
            backgroundSize: `${cellSize}% ${cellSize}%`
          }}
        >
          <div className="absolute inset-0">
            {/* Food */}
            <div
              className="absolute transition-all duration-100 rounded-sm bg-zinc-900 will-change-transform"
              aria-label="Food"
              style={{
                left: `${food.x * cellSize}%`,
                top: `${food.y * cellSize}%`,
                width: `${cellSize * 0.7}%`,
                height: `${cellSize * 0.7}%`,
                margin: `${cellSize * 0.15}%`
              }}
            />

            {/* Snake */}
            {snake.map((segment, index) => (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className="absolute transition-all duration-75 rounded-sm will-change-transform"
                aria-label={index === 0 ? "Snake head" : "Snake body"}
                style={{
                  left: `${segment.x * cellSize}%`,
                  top: `${segment.y * cellSize}%`,
                  width: `${cellSize * 0.8}%`,
                  height: `${cellSize * 0.8}%`,
                  margin: `${cellSize * 0.1}%`,
                  backgroundColor: index === 0 
                    ? '#18181b' 
                    : `rgba(24, 24, 27, ${Math.max(0.3, 1 - index * 0.015)})`,
                  zIndex: snake.length - index
                }}
              />
            ))}

            {/* Overlays */}
            {!gameStarted && !gameOver && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="text-center">
                <button
                  onClick={onStartGame}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 bg-zinc-900 text-white font-medium text-base sm:text-lg rounded hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 transition-colors duration-200"
                  aria-label="Start game"
                >
                  Start Game
                </button>
                <p className="text-zinc-500 mt-3 sm:mt-4 text-xs hidden sm:block">
                  Use arrow keys or WASD to play
                </p>
                <p className="text-zinc-500 mt-3 text-xs sm:hidden">
                  Swipe or use buttons to play
                </p>
              </div>
            </div>
          )}

          {isPaused && !gameOver && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="text-center">
                <h2 className="text-2xl sm:text-3xl font-light text-zinc-900 mb-2">Paused</h2>
                <p className="text-zinc-500 text-xs sm:text-sm">Press SPACE to continue</p>
              </div>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-light text-zinc-900 mb-3 sm:mb-4">Game Over</h2>
                <p className="text-zinc-700 text-lg sm:text-xl mb-4 sm:mb-6">Score: {score}</p>
                {score === highScore && score > 0 && (
                  <p className="text-zinc-600 text-xs sm:text-sm mb-3 sm:mb-4">New High Score</p>
                )}
                <button
                  onClick={onResetGame}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 bg-zinc-900 text-white font-medium text-base sm:text-lg rounded hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 transition-colors duration-200"
                  aria-label="Play again"
                >
                  Play Again
                </button>
                <p className="text-zinc-500 mt-3 sm:mt-4 text-xs">Or press ENTER</p>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </section>
  )
}
