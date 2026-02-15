import { useState, useEffect } from 'react';
import { useAddSleepLog, useUpdateSleepLog } from '../../hooks/useQueries';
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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle } from 'lucide-react';
import type { SleepLog } from '../../backend';
import { dateTimeToNanoseconds, nanosecondsToDateTime } from '../../utils/datetime';

interface SleepFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sleepLog?: SleepLog | null;
}

export function SleepFormDialog({ open, onOpenChange, sleepLog }: SleepFormDialogProps) {
  const addSleepLog = useAddSleepLog();
  const updateSleepLog = useUpdateSleepLog();
  const isEditing = !!sleepLog;

  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (sleepLog) {
      const start = nanosecondsToDateTime(sleepLog.sleepStart);
      const end = nanosecondsToDateTime(sleepLog.sleepEnd);
      setStartDate(start.date);
      setStartTime(start.time);
      setEndDate(end.date);
      setEndTime(end.time);
    } else {
      const now = new Date();
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      yesterday.setHours(22, 0, 0, 0);
      now.setHours(6, 0, 0, 0);

      setStartDate(yesterday.toISOString().split('T')[0]);
      setStartTime('22:00');
      setEndDate(now.toISOString().split('T')[0]);
      setEndTime('06:00');
    }
    setValidationError('');
  }, [sleepLog, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const sleepStart = dateTimeToNanoseconds(startDate, startTime);
    const sleepEnd = dateTimeToNanoseconds(endDate, endTime);

    if (sleepEnd <= sleepStart) {
      setValidationError('Sleep end time must be after sleep start time.');
      return;
    }

    const log: SleepLog = {
      sleepStart,
      sleepEnd,
    };

    if (isEditing) {
      await updateSleepLog.mutateAsync({ old: sleepLog, new: log });
    } else {
      await addSleepLog.mutateAsync(log);
    }

    onOpenChange(false);
  };

  const isPending = addSleepLog.isPending || updateSleepLog.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Sleep Log' : 'Log Sleep'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Update your sleep log details' : 'Record your sleep duration'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {validationError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-3">
            <Label>Sleep Start</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Sleep End</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
            </div>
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
                'Log Sleep'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
