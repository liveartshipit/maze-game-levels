import { MazeCell, Position } from '../stores/gameStore';

export function generateMaze(rows: number, cols: number): MazeCell[][] {
  const maze: MazeCell[][] = [];
  
  // Initialize maze grid
  for (let y = 0; y < rows; y++) {
    maze[y] = [];
    for (let x = 0; x < cols; x++) {
      maze[y][x] = {
        x,
        y,
        walls: { top: true, right: true, bottom: true, left: true },
        visited: false,
      };
    }
  }

  // Depth-First Search maze generation
  const stack: Position[] = [];
  const startCell = maze[0][0];
  startCell.visited = true;
  stack.push({ x: 0, y: 0 });

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const neighbors = getUnvisitedNeighbors(maze, current, rows, cols);

    if (neighbors.length > 0) {
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];
      removeWallBetween(maze[current.y][current.x], maze[next.y][next.x]);
      maze[next.y][next.x].visited = true;
      stack.push(next);
    } else {
      stack.pop();
    }
  }

  return maze;
}

function getUnvisitedNeighbors(
  maze: MazeCell[][],
  pos: Position,
  rows: number,
  cols: number
): Position[] {
  const neighbors: Position[] = [];
  const { x, y } = pos;

  if (y > 0 && !maze[y - 1][x].visited) neighbors.push({ x, y: y - 1 });
  if (x < cols - 1 && !maze[y][x + 1].visited) neighbors.push({ x: x + 1, y });
  if (y < rows - 1 && !maze[y + 1][x].visited) neighbors.push({ x, y: y + 1 });
  if (x > 0 && !maze[y][x - 1].visited) neighbors.push({ x: x - 1, y });

  return neighbors;
}

function removeWallBetween(cell1: MazeCell, cell2: MazeCell): void {
  const dx = cell2.x - cell1.x;
  const dy = cell2.y - cell1.y;

  if (dx === 1) {
    cell1.walls.right = false;
    cell2.walls.left = false;
  } else if (dx === -1) {
    cell1.walls.left = false;
    cell2.walls.right = false;
  } else if (dy === 1) {
    cell1.walls.bottom = false;
    cell2.walls.top = false;
  } else if (dy === -1) {
    cell1.walls.top = false;
    cell2.walls.bottom = false;
  }
}

export function getMazeSizeForLevel(level: number, difficulty: 'easy' | 'medium' | 'hard'): { rows: number; cols: number } {
  const baseSize = difficulty === 'easy' ? 8 : difficulty === 'medium' ? 12 : 16;
  const increment = Math.floor((level - 1) / 3) * 2;
  const size = Math.min(baseSize + increment, 30);
  return { rows: size, cols: size };
}
