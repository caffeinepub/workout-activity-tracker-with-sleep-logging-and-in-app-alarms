import { useDashboardSummary } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Moon, Bell, TrendingUp } from 'lucide-react';
import { QueryState } from '../components/common/QueryState';
import { formatDuration } from '../utils/sleep';

export function DashboardPage() {
  const { data: summary, isLoading, isError, error, refetch } = useDashboardSummary();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Your fitness overview at a glance
        </p>
      </div>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
      >
        {summary && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Today's Activities
                </CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{summary.todayActivitiesCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {summary.todayActivitiesCount === 1 ? 'activity' : 'activities'} logged today
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Activities
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{summary.totalActivitiesCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  All time activities
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Last Sleep
                </CardTitle>
                <Moon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {summary.lastSleepDuration ? formatDuration(summary.lastSleepDuration) : 'N/A'}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {summary.lastSleepDuration ? 'Most recent sleep' : 'No sleep logged yet'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Next Alarm
                </CardTitle>
                <Bell className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {summary.nextAlarmTime || 'None'}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {summary.nextAlarmTime ? 'Upcoming alarm' : 'No alarms set'}
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </QueryState>

      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
          <CardDescription>Your fitness journey summary</CardDescription>
        </CardHeader>
        <CardContent>
          <QueryState
            isLoading={isLoading}
            isError={isError}
            error={error}
            onRetry={refetch}
          >
            {summary && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Average Sleep (Last 7 days)</span>
                  <span className="text-sm text-muted-foreground">
                    {summary.avgSleepDuration ? formatDuration(summary.avgSleepDuration) : 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Alarms</span>
                  <span className="text-sm text-muted-foreground">
                    {summary.activeAlarmsCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Sleep Logs</span>
                  <span className="text-sm text-muted-foreground">
                    {summary.totalSleepLogsCount}
                  </span>
                </div>
              </div>
            )}
          </QueryState>
        </CardContent>
      </Card>
    </div>
  );
}
