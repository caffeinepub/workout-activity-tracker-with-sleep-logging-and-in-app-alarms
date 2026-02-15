import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Edit, Trash2, Bell } from 'lucide-react';
import { useDeleteAlarm, useToggleAlarm } from '../../hooks/useQueries';
import { formatAlarmTime } from '../../utils/datetime';
import type { AlarmEntry } from '../../backend';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface AlarmListProps {
  alarms: AlarmEntry[];
  onEdit: (alarm: AlarmEntry) => void;
}

export function AlarmList({ alarms, onEdit }: AlarmListProps) {
  const deleteAlarm = useDeleteAlarm();
  const toggleAlarm = useToggleAlarm();

  const handleDelete = async (alarm: AlarmEntry) => {
    await deleteAlarm.mutateAsync(alarm);
  };

  const handleToggle = async (alarm: AlarmEntry) => {
    await toggleAlarm.mutateAsync(alarm);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {alarms.map((alarm, index) => (
        <Card
          key={index}
          className={`hover:shadow-soft transition-shadow ${
            alarm.enabled ? 'border-primary/50' : ''
          }`}
        >
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                      alarm.enabled ? 'bg-primary/10' : 'bg-muted'
                    }`}
                  >
                    <Bell
                      className={`h-5 w-5 ${alarm.enabled ? 'text-primary' : 'text-muted-foreground'}`}
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{formatAlarmTime(alarm)}</p>
                    <p className="text-xs text-muted-foreground">{alarm.alarmLabel}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onEdit(alarm)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Alarm</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this alarm? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(alarm)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">
                  {alarm.enabled ? 'Enabled' : 'Disabled'}
                </span>
                <Switch checked={alarm.enabled} onCheckedChange={() => handleToggle(alarm)} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
