import { PlayIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MenuScreenProps {
  onStart: () => void;
}

export function MenuScreen({ onStart }: MenuScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-12 px-8">
      <div className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-gradient-1">
          Maze Runner
        </h1>
        <p className="text-xl md:text-2xl text-hero-text max-w-2xl mx-auto">
          Navigate through progressively challenging mazes. Use arrow keys or touch controls to reach the goal.
        </p>
      </div>

      <Button
        size="lg"
        className="bg-cta-primary text-cta-primary-foreground hover:bg-primary/90 text-lg px-12 py-6 h-auto transition-all duration-300"
        onClick={onStart}
      >
        <PlayIcon className="w-6 h-6 mr-3" strokeWidth={2} />
        Start Game
      </Button>

      <div className="text-center text-muted-foreground space-y-2">
        <p className="text-sm">Controls:</p>
        <p className="text-sm">Arrow Keys or WASD to move</p>
        <p className="text-sm md:hidden">Touch controls available on mobile</p>
      </div>
    </div>
  );
}
