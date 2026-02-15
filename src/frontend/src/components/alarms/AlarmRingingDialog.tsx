import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import type { AlarmEntry } from '../../backend';

interface AlarmRingingDialogProps {
  open: boolean;
  alarm: AlarmEntry | null;
  onDismiss: () => void;
}

export function AlarmRingingDialog({ open, alarm, onDismiss }: AlarmRingingDialogProps) {
  if (!alarm) return null;

  return (
    <Dialog open={open} onOpenChange={onDismiss}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Bell className="h-10 w-10 text-primary animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">Alarm Ringing!</DialogTitle>
          <DialogDescription className="text-center text-lg">
            {alarm.alarmLabel}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button onClick={onDismiss} size="lg" className="w-full sm:w-auto">
            Dismiss
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
