import { useState } from 'react';
import { useGetAlarms } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Plus, Info } from 'lucide-react';
import { AlarmList } from '../components/alarms/AlarmList';
import { AlarmFormDialog } from '../components/alarms/AlarmFormDialog';
import { QueryState } from '../components/common/QueryState';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { AlarmEntry } from '../backend';

export function AlarmsPage() {
  const { data: alarms, isLoading, isError, error, refetch } = useGetAlarms();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<AlarmEntry | null>(null);

  const handleEdit = (alarm: AlarmEntry) => {
    setEditingAlarm(alarm);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingAlarm(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alarms</h1>
          <p className="text-muted-foreground mt-1">
            Set reminders for your fitness routine
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Alarm
        </Button>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Important Note</AlertTitle>
        <AlertDescription>
          Alarms will only trigger while the app is open in your browser. They will not work when
          the app is closed or in the background. For best results, keep the app open when you need
          alarm notifications.
        </AlertDescription>
      </Alert>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={!alarms || alarms.length === 0}
        emptyMessage="No alarms set yet. Create your first alarm to get started!"
        onRetry={refetch}
      >
        {alarms && <AlarmList alarms={alarms} onEdit={handleEdit} />}
      </QueryState>

      <AlarmFormDialog
        open={isDialogOpen}
        onOpenChange={handleCloseDialog}
        alarm={editingAlarm}
      />
    </div>
  );
}
