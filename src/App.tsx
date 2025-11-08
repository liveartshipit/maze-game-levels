import { useEffect, useState, useCallback } from 'react';
import { useGameStore } from './stores/gameStore';
import { generateMaze, getMazeSizeForLevel } from './utils/mazeGenerator';
import { HeaderBar } from './components/HeaderBar';
import { GameCanvas } from './components/GameCanvas';
import { GameHUD } from './components/GameHUD';
import { ControlsOverlay } from './components/ControlsOverlay';
import { MenuScreen } from './components/MenuScreen';
import { LevelCompleteScreen } from './components/LevelCompleteScreen';
import { SettingsModal } from './components/SettingsModal';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { toast } = useToast();

  const {
    gameState,
    currentLevel,
    difficulty,
    setGameState,
    setMaze,
    setMazeSize,
    setPlayerPosition,
    setGoalPosition,
    setElapsedTime,
    incrementTime,
    nextLevel,
    resetGame,
  } = useGameStore();

  const initializeLevel = useCallback(() => {
    const size = getMazeSizeForLevel(currentLevel, difficulty);
    setMazeSize(size);
    const newMaze = generateMaze(size.rows, size.cols);
    setMaze(newMaze);
    setPlayerPosition({ x: 0, y: 0 });
    setGoalPosition({ x: size.cols - 1, y: size.rows - 1 });
    setElapsedTime(0);
  }, [currentLevel, difficulty, setMaze, setMazeSize, setPlayerPosition, setGoalPosition, setElapsedTime]);

  useEffect(() => {
    if (gameState === 'playing') {
      initializeLevel();
    }
  }, [gameState, currentLevel, difficulty, initializeLevel]);

  useEffect(() => {
    if (gameState === 'playing') {
      const timer = setInterval(() => {
        incrementTime();
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [gameState, incrementTime]);

  const handleStart = () => {
    setGameState('playing');
  };

  const handleLevelComplete = () => {
    setGameState('levelComplete');
    toast({
      title: 'Level Complete!',
      description: `You finished level ${currentLevel}`,
      duration: 3000,
    });
  };

  const handleNextLevel = () => {
    nextLevel();
  };

  const handleRestart = () => {
    resetGame();
  };

  const handleMove = (dx: number, dy: number) => {
    const { playerPosition, goalPosition, maze, mazeSize, setPlayerPosition } = useGameStore.getState();
    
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

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <HeaderBar
        onOpenSettings={() => setSettingsOpen(true)}
        onRestart={handleRestart}
      />

      <main className="flex-1 relative overflow-hidden">
        {gameState === 'menu' && <MenuScreen onStart={handleStart} />}

        {gameState === 'playing' && (
          <>
            <GameHUD />
            <GameCanvas onLevelComplete={handleLevelComplete} />
            <ControlsOverlay onMove={handleMove} />
          </>
        )}

        {gameState === 'levelComplete' && (
          <LevelCompleteScreen
            onNextLevel={handleNextLevel}
            onRestart={handleRestart}
          />
        )}
      </main>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <Toaster />
    </div>
  );
}

export default App;
