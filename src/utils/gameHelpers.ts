import type { Position } from '../types/game.types'
import { GRID_SIZE } from '../types/game.types'

export function generateFood(currentSnake: Position[]): Position {
  let newFood: Position
  do {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    }
  } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y))
  return newFood
}

export function checkCollision(head: Position, body: Position[]): boolean {
  // Wall collision
  if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
    return true
  }
  // Self collision
  return body.some(segment => segment.x === head.x && segment.y === head.y)
}
