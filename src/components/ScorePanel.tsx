import { memo } from 'react'

interface ScorePanelProps {
  score: number
  highScore: number
  snakeLength: number
}

function ScorePanel({ score, highScore, snakeLength }: ScorePanelProps) {
  return (
    <section 
      className="bg-white rounded-lg shadow-lg p-4 sm:p-6 border border-zinc-200 mb-4 md:mb-6"
      aria-label="Game statistics"
    >
      <div className="space-y-3 sm:space-y-4">
        <div className="pb-3 sm:pb-4 border-b border-zinc-200">
          <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Score</p>
          <p className="text-3xl sm:text-4xl font-light text-zinc-900" aria-live="polite">{score}</p>
        </div>
        <div className="pb-3 sm:pb-4 border-b border-zinc-200">
          <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Best</p>
          <p className="text-xl sm:text-2xl font-light text-zinc-700">{highScore}</p>
        </div>
        <div>
          <p className="text-zinc-500 text-xs uppercase tracking-wide mb-1">Length</p>
          <p className="text-xl sm:text-2xl font-light text-zinc-700" aria-live="polite">{snakeLength}</p>
        </div>
      </div>
    </section>
  )
}

export default memo(ScorePanel)

