import { create } from 'zustand';

export type GameState = 'menu' | 'playing' | 'paused' | 'levelComplete' | 'gameOver';

export interface Position {
  x: number;
  y: number;
}

export interface MazeCell {
  x: number;
  y: number;
  walls: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
  visited: boolean;
}

interface GameStore {
  gameState: GameState;
  currentLevel: number;
  elapsedTime: number;
  playerPosition: Position;
  goalPosition: Position;
  maze: MazeCell[][];
  mazeSize: { rows: number; cols: number };
  difficulty: 'easy' | 'medium' | 'hard';
  soundEnabled: boolean;
  controlSensitivity: number;
  
  setGameState: (state: GameState) => void;
  setCurrentLevel: (level: number) => void;
  setElapsedTime: (time: number) => void;
  incrementTime: () => void;
  setPlayerPosition: (position: Position) => void;
  setGoalPosition: (position: Position) => void;
  setMaze: (maze: MazeCell[][]) => void;
  setMazeSize: (size: { rows: number; cols: number }) => void;
  setDifficulty: (difficulty: 'easy' | 'medium' | 'hard') => void;
  setSoundEnabled: (enabled: boolean) => void;
  setControlSensitivity: (sensitivity: number) => void;
  resetGame: () => void;
  nextLevel: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  gameState: 'menu',
  currentLevel: 1,
  elapsedTime: 0,
  playerPosition: { x: 0, y: 0 },
  goalPosition: { x: 0, y: 0 },
  maze: [],
  mazeSize: { rows: 10, cols: 10 },
  difficulty: 'medium',
  soundEnabled: true,
  controlSensitivity: 1,

  setGameState: (state) => set({ gameState: state }),
  setCurrentLevel: (level) => set({ currentLevel: level }),
  setElapsedTime: (time) => set({ elapsedTime: time }),
  incrementTime: () => set((state) => ({ elapsedTime: state.elapsedTime + 1 })),
  setPlayerPosition: (position) => set({ playerPosition: position }),
  setGoalPosition: (position) => set({ goalPosition: position }),
  setMaze: (maze) => set({ maze }),
  setMazeSize: (size) => set({ mazeSize: size }),
  setDifficulty: (difficulty) => set({ difficulty }),
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  setControlSensitivity: (sensitivity) => set({ controlSensitivity: sensitivity }),
  
  resetGame: () => set({
    gameState: 'menu',
    currentLevel: 1,
    elapsedTime: 0,
    playerPosition: { x: 0, y: 0 },
    goalPosition: { x: 0, y: 0 },
  }),
  
  nextLevel: () => set((state) => ({
    currentLevel: state.currentLevel + 1,
    elapsedTime: 0,
    gameState: 'playing',
  })),
}));
