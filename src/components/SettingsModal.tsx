import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { useGameStore } from '../stores/gameStore';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const {
    difficulty,
    soundEnabled,
    controlSensitivity,
    setDifficulty,
    setSoundEnabled,
    setControlSensitivity,
  } = useGameStore();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-card text-card-foreground border-primary/30 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-foreground">Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-8 py-4">
          <div className="space-y-4">
            <Label className="text-base font-semibold text-foreground">Difficulty</Label>
            <div className="flex gap-3">
              <Button
                variant={difficulty === 'easy' ? 'default' : 'outline'}
                className={
                  difficulty === 'easy'
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground'
                }
                onClick={() => setDifficulty('easy')}
              >
                Easy
              </Button>
              <Button
                variant={difficulty === 'medium' ? 'default' : 'outline'}
                className={
                  difficulty === 'medium'
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground'
                }
                onClick={() => setDifficulty('medium')}
              >
                Medium
              </Button>
              <Button
                variant={difficulty === 'hard' ? 'default' : 'outline'}
                className={
                  difficulty === 'hard'
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground'
                }
                onClick={() => setDifficulty('hard')}
              >
                Hard
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="sound-toggle" className="text-base font-semibold text-foreground">
              Sound Effects
            </Label>
            <Switch
              id="sound-toggle"
              checked={soundEnabled}
              onCheckedChange={setSoundEnabled}
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="sensitivity-slider" className="text-base font-semibold text-foreground">
              Control Sensitivity: {controlSensitivity.toFixed(1)}
            </Label>
            <Slider
              id="sensitivity-slider"
              min={0.5}
              max={2}
              step={0.1}
              value={[controlSensitivity]}
              onValueChange={(value) => setControlSensitivity(value[0])}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
