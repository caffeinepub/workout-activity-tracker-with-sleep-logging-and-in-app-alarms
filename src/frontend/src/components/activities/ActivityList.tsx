import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import { useDeleteActivity } from '../../hooks/useQueries';
import { formatActivityDate } from '../../utils/datetime';
import type { ActivityLog } from '../../backend';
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

interface ActivityListProps {
  activities: ActivityLog[];
  onEdit: (activity: ActivityLog) => void;
}

export function ActivityList({ activities, onEdit }: ActivityListProps) {
  const deleteActivity = useDeleteActivity();

  const handleDelete = async (activity: ActivityLog) => {
    await deleteActivity.mutateAsync(activity);
  };

  const getActivityColor = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName === 'walking') return 'bg-chart-1/10 text-chart-1 border-chart-1/20';
    if (lowerName === 'game') return 'bg-chart-2/10 text-chart-2 border-chart-2/20';
    if (lowerName === 'cricket') return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {activities.map((activity, index) => (
        <Card key={index} className="hover:shadow-soft transition-shadow">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <Badge variant="outline" className={getActivityColor(activity.activityName)}>
                  {activity.activityName}
                </Badge>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onEdit(activity)}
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
                        <AlertDialogTitle>Delete Activity</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this activity? This action cannot be
                          undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(activity)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{formatActivityDate(activity.activityTime)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{Number(activity.duration)} min</span>
                </div>
                {activity.amountOrNotes && (
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">Notes</p>
                    <p className="text-sm mt-1">{activity.amountOrNotes}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
