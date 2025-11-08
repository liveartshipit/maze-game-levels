import { TrophyIcon, ArrowRightIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGameStore } from '../stores/gameStore';

interface LevelCompleteScreenProps {
  onNextLevel: () => void;
  onRestart: () => void;
}

export function LevelCompleteScreen({ onNextLevel, onRestart }: LevelCompleteScreenProps) {
  const { currentLevel, elapsedTime } = useGameStore();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-sm z-50">
      <div className="bg-card border-2 border-success rounded-lg p-12 max-w-md w-full mx-4 space-y-8 text-center">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center">
            <TrophyIcon className="w-16 h-16 text-success" strokeWidth={2} />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl font-headline font-bold text-gradient-2">
            Level Complete!
          </h2>
          <p className="text-lg text-foreground">
            You completed Level {currentLevel}
          </p>
          <p className="text-muted-foreground font-mono">
            Time: {formatTime(elapsedTime)}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            size="lg"
            className="bg-success text-success-foreground hover:bg-success/90 w-full"
            onClick={onNextLevel}
          >
            Next Level
            <ArrowRightIcon className="w-5 h-5 ml-2" strokeWidth={2} />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground w-full"
            onClick={onRestart}
          >
            <RotateCcwIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Restart Game
          </Button>
        </div>
      </div>
    </div>
  );
}
