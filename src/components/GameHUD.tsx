import { ClockIcon, TrophyIcon } from 'lucide-react';
import { useGameStore } from '../stores/gameStore';

export function GameHUD() {
  const { currentLevel, elapsedTime, gameState } = useGameStore();

  if (gameState === 'menu') return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-4 z-10">
      <div className="flex items-center gap-3 bg-card/90 backdrop-blur-sm px-6 py-3 rounded-lg border border-primary/30">
        <TrophyIcon className="w-6 h-6 text-primary" strokeWidth={2} />
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground font-mono">Level</span>
          <span className="text-lg font-headline font-semibold text-foreground">{currentLevel}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-card/90 backdrop-blur-sm px-6 py-3 rounded-lg border border-primary/30">
        <ClockIcon className="w-6 h-6 text-primary" strokeWidth={2} />
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground font-mono">Time</span>
          <span className="text-lg font-mono font-semibold text-foreground">{formatTime(elapsedTime)}</span>
        </div>
      </div>
    </div>
  );
}
