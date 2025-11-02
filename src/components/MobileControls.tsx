import { memo } from 'react'
import type { Direction } from '../types/game.types'

interface MobileControlsProps {
  direction: Direction
  gameStarted: boolean
  gameOver: boolean
  onDirectionChange: (direction: Direction) => void
}

function MobileControls({ 
  direction, 
  gameStarted, 
  gameOver,
  onDirectionChange 
}: MobileControlsProps) {
  const handleDirection = (newDirection: Direction) => {
    if (gameOver) return
    
    // Prevent opposite direction
    if (
      (newDirection === 'UP' && direction === 'DOWN') ||
      (newDirection === 'DOWN' && direction === 'UP') ||
      (newDirection === 'LEFT' && direction === 'RIGHT') ||
      (newDirection === 'RIGHT' && direction === 'LEFT')
    ) {
      return
    }
    
    onDirectionChange(newDirection)
  }

  if (!gameStarted || gameOver) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:hidden z-50">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-3 border border-zinc-200">
        <div className="grid grid-cols-3 gap-2" style={{ width: '180px', height: '180px' }}>
          {/* Empty top-left */}
          <div />
          
          {/* Up button */}
          <button
            onClick={() => handleDirection('UP')}
            className="bg-zinc-900 text-white rounded-lg active:bg-zinc-700 transition-colors flex items-center justify-center touch-manipulation"
            aria-label="Move up"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
          
          {/* Empty top-right */}
          <div />
          
          {/* Left button */}
          <button
            onClick={() => handleDirection('LEFT')}
            className="bg-zinc-900 text-white rounded-lg active:bg-zinc-700 transition-colors flex items-center justify-center touch-manipulation"
            aria-label="Move left"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Center (empty or pause button) */}
          <div className="bg-zinc-100 rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-zinc-400 rounded-full" />
          </div>
          
          {/* Right button */}
          <button
            onClick={() => handleDirection('RIGHT')}
            className="bg-zinc-900 text-white rounded-lg active:bg-zinc-700 transition-colors flex items-center justify-center touch-manipulation"
            aria-label="Move right"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Empty bottom-left */}
          <div />
          
          {/* Down button */}
          <button
            onClick={() => handleDirection('DOWN')}
            className="bg-zinc-900 text-white rounded-lg active:bg-zinc-700 transition-colors flex items-center justify-center touch-manipulation"
            aria-label="Move down"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {/* Empty bottom-right */}
          <div />
        </div>
      </div>
    </div>
  )
}

export default memo(MobileControls)
