import { useState, useEffect } from 'react';
import { useAddActivity, useUpdateActivity } from '../../hooks/useQueries';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import type { ActivityLog } from '../../backend';
import { dateTimeToNanoseconds, nanosecondsToDateTime } from '../../utils/datetime';

interface ActivityFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity?: ActivityLog | null;
}

export function ActivityFormDialog({ open, onOpenChange, activity }: ActivityFormDialogProps) {
  const addActivity = useAddActivity();
  const updateActivity = useUpdateActivity();
  const isEditing = !!activity;

  const [activityType, setActivityType] = useState('Walking');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (activity) {
      setActivityType(activity.activityName);
      const dt = nanosecondsToDateTime(activity.activityTime);
      setDate(dt.date);
      setTime(dt.time);
      setDuration(String(Number(activity.duration)));
      setNotes(activity.amountOrNotes);
    } else {
      const now = new Date();
      setActivityType('Walking');
      setDate(now.toISOString().split('T')[0]);
      setTime(now.toTimeString().slice(0, 5));
      setDuration('');
      setNotes('');
    }
  }, [activity, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const activityTime = dateTimeToNanoseconds(date, time);
    const activityLog: ActivityLog = {
      activityName: activityType,
      activityTime,
      duration: BigInt(duration),
      amountOrNotes: notes,
    };

    if (isEditing) {
      await updateActivity.mutateAsync({ old: activity, new: activityLog });
    } else {
      await addActivity.mutateAsync(activityLog);
    }

    onOpenChange(false);
  };

  const isPending = addActivity.isPending || updateActivity.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Activity' : 'Add Activity'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Update your activity details' : 'Log a new workout or activity'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="activityType">Activity Type</Label>
            <Select value={activityType} onValueChange={setActivityType}>
              <SelectTrigger id="activityType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Walking">Walking</SelectItem>
                <SelectItem value="Game">Game</SelectItem>
                <SelectItem value="Cricket">Cricket</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 30"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional details..."
              rows={3}
            />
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
                'Add Activity'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
