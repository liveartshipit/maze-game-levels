import { SettingsIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderBarProps {
  onOpenSettings: () => void;
  onRestart: () => void;
}

export function HeaderBar({ onOpenSettings, onRestart }: HeaderBarProps) {
  return (
    <header className="w-full bg-card/50 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-headline font-bold text-gradient-1">
          Maze Runner
        </h1>

        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            className="text-navbar-text hover:text-primary hover:bg-accent transition-all duration-300"
            onClick={onRestart}
            aria-label="Restart game"
          >
            <RotateCcwIcon className="w-6 h-6" strokeWidth={2} />
          </Button>
          
          <Button
            size="icon"
            variant="ghost"
            className="text-navbar-text hover:text-primary hover:bg-accent transition-all duration-300"
            onClick={onOpenSettings}
            aria-label="Open settings"
          >
            <SettingsIcon className="w-6 h-6" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </header>
  );
}
