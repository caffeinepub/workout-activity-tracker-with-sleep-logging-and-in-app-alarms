import { useState, useEffect } from 'react';
import { useAddAlarm, useUpdateAlarm } from '../../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';
import type { AlarmEntry } from '../../backend';

interface AlarmFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alarm?: AlarmEntry | null;
}

export function AlarmFormDialog({ open, onOpenChange, alarm }: AlarmFormDialogProps) {
  const addAlarm = useAddAlarm();
  const updateAlarm = useUpdateAlarm();
  const isEditing = !!alarm;

  const [label, setLabel] = useState('');
  const [hour, setHour] = useState('07');
  const [minute, setMinute] = useState('00');
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (alarm) {
      setLabel(alarm.alarmLabel);
      setHour(String(alarm.alarmHour).padStart(2, '0'));
      setMinute(String(alarm.alarmMinute).padStart(2, '0'));
      setEnabled(alarm.enabled);
    } else {
      setLabel('');
      setHour('07');
      setMinute('00');
      setEnabled(true);
    }
  }, [alarm, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const alarmEntry: AlarmEntry = {
      alarmLabel: label,
      alarmHour: parseInt(hour, 10),
      alarmMinute: parseInt(minute, 10),
      enabled,
      alsoRingHoursLater: false,
      alarmDay: undefined,
    };

    if (isEditing) {
      await updateAlarm.mutateAsync({ old: alarm, new: alarmEntry });
    } else {
      await addAlarm.mutateAsync(alarmEntry);
    }

    onOpenChange(false);
  };

  const isPending = addAlarm.isPending || updateAlarm.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Alarm' : 'Add Alarm'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Update your alarm details' : 'Create a new alarm reminder'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Alarm Label</Label>
            <Input
              id="label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Morning Workout"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Time</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min="0"
                max="23"
                value={hour}
                onChange={(e) => setHour(e.target.value.padStart(2, '0'))}
                className="w-20 text-center"
                required
              />
              <span className="text-2xl font-bold">:</span>
              <Input
                type="number"
                min="0"
                max="59"
                value={minute}
                onChange={(e) => setMinute(e.target.value.padStart(2, '0'))}
                className="w-20 text-center"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="enabled">Enable alarm</Label>
            <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : isEditing ? (
                'Update'
              ) : (
                'Add Alarm'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
