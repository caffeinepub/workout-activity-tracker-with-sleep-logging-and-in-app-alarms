import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Moon } from 'lucide-react';
import { useDeleteSleepLog } from '../../hooks/useQueries';
import { formatSleepDateTime, computeSleepDuration, formatDuration } from '../../utils/sleep';
import type { SleepLog } from '../../backend';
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

interface SleepListProps {
  sleepLogs: SleepLog[];
  onEdit: (log: SleepLog) => void;
}

export function SleepList({ sleepLogs, onEdit }: SleepListProps) {
  const deleteSleepLog = useDeleteSleepLog();

  const handleDelete = async (log: SleepLog) => {
    await deleteSleepLog.mutateAsync(log);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sleepLogs.map((log, index) => {
        const duration = computeSleepDuration(log);
        return (
          <Card key={index} className="hover:shadow-soft transition-shadow">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Moon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{formatDuration(duration)}</p>
                      <p className="text-xs text-muted-foreground">Total sleep</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(log)}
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
                          <AlertDialogTitle>Delete Sleep Log</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this sleep log? This action cannot be
                            undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(log)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sleep Start</span>
                    <span className="font-medium">{formatSleepDateTime(log.sleepStart)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sleep End</span>
                    <span className="font-medium">{formatSleepDateTime(log.sleepEnd)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
