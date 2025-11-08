import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../stores/gameStore';

interface GameCanvasProps {
  onLevelComplete: () => void;
}

export function GameCanvas({ onLevelComplete }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [cellSize, setCellSize] = useState(40);
  
  const {
    maze,
    playerPosition,
    goalPosition,
    setPlayerPosition,
    mazeSize,
    gameState,
  } = useGameStore();

  const playerImageRef = useRef<HTMLImageElement>();
  const goalImageRef = useRef<HTMLImageElement>();
  const bgImageRef = useRef<HTMLImageElement>();

  useEffect(() => {
    const playerImg = new Image();
    playerImg.src = 'https://c.animaapp.com/mhqkjl9gUzVkSu/img/ai_2.png';
    playerImageRef.current = playerImg;

    const goalImg = new Image();
    goalImg.src = 'https://c.animaapp.com/mhqkjl9gUzVkSu/img/ai_3.png';
    goalImageRef.current = goalImg;

    const bgImg = new Image();
    bgImg.src = 'https://c.animaapp.com/mhqkjl9gUzVkSu/img/ai_1.png';
    bgImageRef.current = bgImg;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      const container = canvas.parentElement;
      if (!container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const aspectRatio = mazeSize.cols / mazeSize.rows;

      let width = containerWidth - 32;
      let height = width / aspectRatio;

      if (height > containerHeight - 32) {
        height = containerHeight - 32;
        width = height * aspectRatio;
      }

      canvas.width = width;
      canvas.height = height;

      const newCellSize = Math.min(width / mazeSize.cols, height / mazeSize.rows);
      setCellSize(newCellSize);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    return () => window.removeEventListener('resize', updateCanvasSize);
  }, [mazeSize]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background texture
      if (bgImageRef.current?.complete) {
        ctx.globalAlpha = 0.15;
        ctx.drawImage(bgImageRef.current, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }

      // Draw maze
      ctx.strokeStyle = 'hsl(180, 90%, 65%)';
      ctx.lineWidth = 2;

      maze.forEach((row) => {
        row.forEach((cell) => {
          const x = cell.x * cellSize;
          const y = cell.y * cellSize;

          ctx.beginPath();
          if (cell.walls.top) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + cellSize, y);
          }
          if (cell.walls.right) {
            ctx.moveTo(x + cellSize, y);
            ctx.lineTo(x + cellSize, y + cellSize);
          }
          if (cell.walls.bottom) {
            ctx.moveTo(x, y + cellSize);
            ctx.lineTo(x + cellSize, y + cellSize);
          }
          if (cell.walls.left) {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + cellSize);
          }
          ctx.stroke();
        });
      });

      // Draw goal
      const goalX = goalPosition.x * cellSize;
      const goalY = goalPosition.y * cellSize;
      
      if (goalImageRef.current?.complete) {
        const imgSize = cellSize * 0.8;
        const offset = (cellSize - imgSize) / 2;
        ctx.drawImage(
          goalImageRef.current,
          goalX + offset,
          goalY + offset,
          imgSize,
          imgSize
        );
      } else {
        ctx.fillStyle = 'hsl(145, 70%, 50%)';
        ctx.beginPath();
        ctx.arc(
          goalX + cellSize / 2,
          goalY + cellSize / 2,
          cellSize * 0.3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Draw player
      const playerX = playerPosition.x * cellSize;
      const playerY = playerPosition.y * cellSize;
      
      if (playerImageRef.current?.complete) {
        const imgSize = cellSize * 0.7;
        const offset = (cellSize - imgSize) / 2;
        ctx.drawImage(
          playerImageRef.current,
          playerX + offset,
          playerY + offset,
          imgSize,
          imgSize
        );
      } else {
        ctx.fillStyle = 'hsl(180, 90%, 65%)';
        ctx.beginPath();
        ctx.arc(
          playerX + cellSize / 2,
          playerY + cellSize / 2,
          cellSize * 0.25,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [maze, playerPosition, goalPosition, cellSize, gameState]);

  useEffect(() => {
    if (
      playerPosition.x === goalPosition.x &&
      playerPosition.y === goalPosition.y &&
      gameState === 'playing'
    ) {
      onLevelComplete();
    }
  }, [playerPosition, goalPosition, gameState, onLevelComplete]);

  const movePlayer = (dx: number, dy: number) => {
    if (gameState !== 'playing') return;

    const newX = playerPosition.x + dx;
    const newY = playerPosition.y + dy;

    if (newX < 0 || newX >= mazeSize.cols || newY < 0 || newY >= mazeSize.rows) {
      return;
    }

    const currentCell = maze[playerPosition.y][playerPosition.x];

    if (dx === 1 && currentCell.walls.right) return;
    if (dx === -1 && currentCell.walls.left) return;
    if (dy === 1 && currentCell.walls.bottom) return;
    if (dy === -1 && currentCell.walls.top) return;

    setPlayerPosition({ x: newX, y: newY });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, playerPosition, maze, mazeSize]);

  return (
    <div className="flex items-center justify-center w-full h-full p-4">
      <canvas
        ref={canvasRef}
        className="border-2 border-primary rounded-lg shadow-lg"
        style={{ maxWidth: '100%', maxHeight: '100%' }}
      />
    </div>
  );
}
