import { ArrowUpIcon, ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGameStore } from '../stores/gameStore';

interface ControlsOverlayProps {
  onMove: (dx: number, dy: number) => void;
}

export function ControlsOverlay({ onMove }: ControlsOverlayProps) {
  const { gameState } = useGameStore();

  if (gameState !== 'playing') return null;

  return (
    <div className="md:hidden fixed bottom-8 left-0 right-0 flex items-center justify-center pointer-events-none">
      <div className="relative w-48 h-48 pointer-events-auto">
        <Button
          size="icon"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/20 text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          onClick={() => onMove(0, -1)}
          aria-label="Move up"
        >
          <ArrowUpIcon className="w-8 h-8" strokeWidth={2} />
        </Button>
        
        <Button
          size="icon"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/20 text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          onClick={() => onMove(0, 1)}
          aria-label="Move down"
        >
          <ArrowDownIcon className="w-8 h-8" strokeWidth={2} />
        </Button>
        
        <Button
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-primary/20 text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          onClick={() => onMove(-1, 0)}
          aria-label="Move left"
        >
          <ArrowLeftIcon className="w-8 h-8" strokeWidth={2} />
        </Button>
        
        <Button
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-primary/20 text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          onClick={() => onMove(1, 0)}
          aria-label="Move right"
        >
          <ArrowRightIcon className="w-8 h-8" strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
}
