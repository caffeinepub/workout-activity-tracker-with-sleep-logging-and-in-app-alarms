import { useState } from 'react';
import { useGetActivityLogs } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ActivityList } from '../components/activities/ActivityList';
import { ActivityFormDialog } from '../components/activities/ActivityFormDialog';
import { QueryState } from '../components/common/QueryState';
import type { ActivityLog } from '../backend';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function ActivitiesPage() {
  const { data: activities, isLoading, isError, error, refetch } = useGetActivityLogs();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityLog | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const handleEdit = (activity: ActivityLog) => {
    setEditingActivity(activity);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingActivity(null);
  };

  const filteredActivities = activities?.filter((activity) => {
    if (filterType === 'all') return true;
    return activity.activityName.toLowerCase() === filterType.toLowerCase();
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activities</h1>
          <p className="text-muted-foreground mt-1">
            Track your workouts and physical activities
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Activity
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">Filter:</span>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All activities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="walking">Walking</SelectItem>
            <SelectItem value="game">Game</SelectItem>
            <SelectItem value="cricket">Cricket</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={!filteredActivities || filteredActivities.length === 0}
        emptyMessage={
          filterType === 'all'
            ? 'No activities logged yet. Start by adding your first activity!'
            : `No ${filterType} activities found. Try a different filter.`
        }
        onRetry={refetch}
      >
        {filteredActivities && (
          <ActivityList activities={filteredActivities} onEdit={handleEdit} />
        )}
      </QueryState>

      <ActivityFormDialog
        open={isDialogOpen}
        onOpenChange={handleCloseDialog}
        activity={editingActivity}
      />
    </div>
  );
}
