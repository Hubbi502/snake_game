# 🐍 Snake Game - Modern & Responsive

A modern, clean, and fully responsive implementation of the classic Snake game built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🎮 **Classic Gameplay** - Eat food, grow longer, avoid hitting walls or yourself
- 📱 **Mobile-Friendly** - Touch controls (swipe & on-screen buttons) for mobile devices
- ⌨️ **Keyboard Support** - Arrow keys and WASD controls for desktop
- 🎨 **Clean Design** - Minimalist, elegant UI with smooth animations
- 💾 **High Score Tracking** - Automatically saves your best score
- ♿ **Accessible** - Proper ARIA labels and semantic HTML
- 🚀 **Performance Optimized** - React.memo, useMemo, and efficient rendering
- 📊 **SEO Friendly** - Comprehensive meta tags and semantic structure

## 🎯 How to Play

### Desktop
- **Arrow Keys** or **WASD** - Move the snake
- **Space** - Pause/Resume
- **Enter** - Restart after game over

### Mobile
- **Swipe** - Swipe in any direction to move
- **On-Screen Buttons** - Use the D-pad controls at the bottom
- **Tap** - Tap to start the game

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/              # React components
│   ├── Header.tsx          # Game header
│   ├── GameBoard.tsx       # Main game board with snake & food
│   ├── ScorePanel.tsx      # Score display panel
│   ├── ControlsPanel.tsx   # Controls instructions
│   ├── MobileControls.tsx  # Mobile D-pad controls
│   ├── SEO.tsx             # SEO meta tags component
│   └── index.ts            # Barrel exports
│
├── hooks/                  # Custom React hooks
│   ├── useGameLoop.ts      # Game loop and movement logic
│   ├── useKeyboardControls.ts  # Keyboard input handling
│   ├── useTouchControls.ts     # Touch/swipe input handling
│   └── index.ts            # Barrel exports
│
├── types/                  # TypeScript types
│   └── game.types.ts       # Game-related types & constants
│
├── utils/                  # Helper functions
│   └── gameHelpers.ts      # Collision detection, food generation
│
├── App.tsx                 # Main app component
└── main.tsx               # Entry point
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS 4** - Styling
- **ESLint** - Code linting

## 🎨 Design Features

- **Responsive Layout** - Adapts to all screen sizes
- **Touch-Optimized** - Smooth touch interactions on mobile
- **Constant Speed** - Consistent gameplay experience
- **Clean Aesthetics** - Zinc color palette for modern look
- **Smooth Animations** - CSS transitions for fluid movement

## 📱 Mobile Optimization

- Touch and swipe gesture support
- On-screen D-pad controls
- Prevents pull-to-refresh interference
- Optimized button sizes for touch targets
- Responsive game board scaling

## 🔧 Configuration

Game constants can be modified in `src/types/game.types.ts`:

```typescript
export const GRID_SIZE = 20      // Grid dimensions (20x20)
export const CELL_SIZE = 25      // Cell size in pixels
export const GAME_SPEED = 150    // Game speed in milliseconds
```

## 📈 Performance

- React.memo for component memoization
- useMemo for expensive calculations
- useCallback for stable function references
- Efficient requestAnimationFrame game loop
- CSS GPU acceleration (will-change)

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT License - feel free to use this project for learning or your own games!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using React & Tailwind CSS
