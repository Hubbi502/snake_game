import { memo } from 'react'

function ControlsPanel() {
  return (
    <section 
      className="bg-white rounded-lg shadow-lg p-4 sm:p-6 border border-zinc-200"
      aria-label="Game controls and instructions"
    >
      <h2 className="text-base sm:text-lg font-medium text-zinc-900 mb-3 sm:mb-4">Controls</h2>
      
      {/* Desktop Controls */}
      <div className="space-y-2.5 sm:space-y-3 text-zinc-600 text-sm">
        <div className="flex items-start gap-2 sm:gap-3">
          <span className="text-zinc-400 mt-0.5 text-sm sm:text-base" aria-hidden="true">↑↓←→</span>
          <div>
            <p className="font-medium text-zinc-900 text-sm">Arrow Keys / WASD</p>
            <p className="text-xs text-zinc-500">Move the snake</p>
          </div>
        </div>
        <div className="flex items-start gap-2 sm:gap-3">
          <span className="text-zinc-400 mt-0.5 text-sm sm:text-base" aria-hidden="true">⎵</span>
          <div>
            <p className="font-medium text-zinc-900 text-sm">Space</p>
            <p className="text-xs text-zinc-500">Pause / Resume</p>
          </div>
        </div>
        <div className="flex items-start gap-2 sm:gap-3">
          <span className="text-zinc-400 mt-0.5 text-sm sm:text-base" aria-hidden="true">↵</span>
          <div>
            <p className="font-medium text-zinc-900 text-sm">Enter</p>
            <p className="text-xs text-zinc-500">Restart game</p>
          </div>
        </div>
      </div>

      {/* Mobile Controls Info */}
      <div className="mt-4 p-3 bg-zinc-50 rounded-lg lg:hidden">
        <div className="flex items-start gap-2">
          <span className="text-zinc-400 mt-0.5 text-sm" aria-hidden="true">📱</span>
          <div>
            <p className="font-medium text-zinc-900 text-sm">Mobile Controls</p>
            <p className="text-xs text-zinc-500">Use on-screen buttons or swipe to move</p>
          </div>
        </div>
      </div>

      <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-zinc-200">
        <h3 className="font-medium text-zinc-900 mb-2 sm:mb-3 text-sm">How to Play</h3>
        <ul className="text-xs text-zinc-600 space-y-1.5 sm:space-y-2 leading-relaxed">
          <li>• Collect food to grow longer</li>
          <li>• Avoid hitting walls or yourself</li>
          <li>• Score points with each food eaten</li>
        </ul>
      </div>
    </section>
  )
}

export default memo(ControlsPanel)

