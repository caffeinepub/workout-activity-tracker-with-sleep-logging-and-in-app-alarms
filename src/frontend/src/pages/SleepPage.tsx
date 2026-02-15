import { useState } from 'react';
import { useGetSleepLogs } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SleepList } from '../components/sleep/SleepList';
import { SleepFormDialog } from '../components/sleep/SleepFormDialog';
import { QueryState } from '../components/common/QueryState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { computeAverageSleepDuration, formatDuration } from '../utils/sleep';
import type { SleepLog } from '../backend';

export function SleepPage() {
  const { data: sleepLogs, isLoading, isError, error, refetch } = useGetSleepLogs();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLog, setEditingLog] = useState<SleepLog | null>(null);

  const handleEdit = (log: SleepLog) => {
    setEditingLog(log);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingLog(null);
  };

  const avgDuration = sleepLogs ? computeAverageSleepDuration(sleepLogs, 7) : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sleep Tracking</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your sleep patterns and duration
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Log Sleep
        </Button>
      </div>

      {sleepLogs && sleepLogs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Sleep Summary</CardTitle>
            <CardDescription>Your recent sleep statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Average Duration (Last 7 entries)</span>
                <span className="text-sm text-muted-foreground">
                  {avgDuration ? formatDuration(avgDuration) : 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total Sleep Logs</span>
                <span className="text-sm text-muted-foreground">{sleepLogs.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={!sleepLogs || sleepLogs.length === 0}
        emptyMessage="No sleep logs yet. Start tracking your sleep patterns!"
        onRetry={refetch}
      >
        {sleepLogs && <SleepList sleepLogs={sleepLogs} onEdit={handleEdit} />}
      </QueryState>

      <SleepFormDialog
        open={isDialogOpen}
        onOpenChange={handleCloseDialog}
        sleepLog={editingLog}
      />
    </div>
  );
}
