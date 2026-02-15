import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { ActivityLog, SleepLog, AlarmEntry, UserProfile } from '../backend';
import { toast } from 'sonner';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetActivityLogs() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ActivityLog[]>({
    queryKey: ['activityLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivityLogs();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddActivity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (activity: ActivityLog) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addActivity(activity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activityLogs'] });
      toast.success('Activity added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add activity: ${error.message}`);
    },
  });
}

export function useUpdateActivity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ old, new: newActivity }: { old: ActivityLog; new: ActivityLog }) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedLogs = profile.activityLogs.map((log) =>
        log.activityTime === old.activityTime &&
        log.activityName === old.activityName &&
        log.duration === old.duration
          ? newActivity
          : log
      );

      await actor.saveCallerUserProfile({ ...profile, activityLogs: updatedLogs });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activityLogs'] });
      toast.success('Activity updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update activity: ${error.message}`);
    },
  });
}

export function useDeleteActivity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (activity: ActivityLog) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedLogs = profile.activityLogs.filter(
        (log) =>
          !(
            log.activityTime === activity.activityTime &&
            log.activityName === activity.activityName &&
            log.duration === activity.duration
          )
      );

      await actor.saveCallerUserProfile({ ...profile, activityLogs: updatedLogs });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activityLogs'] });
      toast.success('Activity deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete activity: ${error.message}`);
    },
  });
}

export function useGetSleepLogs() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SleepLog[]>({
    queryKey: ['sleepLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSleepLogs();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddSleepLog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (log: SleepLog) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addSleepLog(log);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sleepLogs'] });
      toast.success('Sleep log added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add sleep log: ${error.message}`);
    },
  });
}

export function useUpdateSleepLog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ old, new: newLog }: { old: SleepLog; new: SleepLog }) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedLogs = profile.sleepLogs.map((log) =>
        log.sleepStart === old.sleepStart && log.sleepEnd === old.sleepEnd ? newLog : log
      );

      await actor.saveCallerUserProfile({ ...profile, sleepLogs: updatedLogs });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sleepLogs'] });
      toast.success('Sleep log updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update sleep log: ${error.message}`);
    },
  });
}

export function useDeleteSleepLog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (log: SleepLog) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedLogs = profile.sleepLogs.filter(
        (l) => !(l.sleepStart === log.sleepStart && l.sleepEnd === log.sleepEnd)
      );

      await actor.saveCallerUserProfile({ ...profile, sleepLogs: updatedLogs });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sleepLogs'] });
      toast.success('Sleep log deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete sleep log: ${error.message}`);
    },
  });
}

export function useGetAlarms() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<AlarmEntry[]>({
    queryKey: ['alarms'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAlarms();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddAlarm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alarm: AlarmEntry) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addAlarm(alarm);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alarms'] });
      toast.success('Alarm added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add alarm: ${error.message}`);
    },
  });
}

export function useUpdateAlarm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ old, new: newAlarm }: { old: AlarmEntry; new: AlarmEntry }) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedAlarms = profile.alarms.map((alarm) =>
        alarm.alarmLabel === old.alarmLabel &&
        alarm.alarmHour === old.alarmHour &&
        alarm.alarmMinute === old.alarmMinute
          ? newAlarm
          : alarm
      );

      await actor.saveCallerUserProfile({ ...profile, alarms: updatedAlarms });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alarms'] });
      toast.success('Alarm updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update alarm: ${error.message}`);
    },
  });
}

export function useDeleteAlarm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alarm: AlarmEntry) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedAlarms = profile.alarms.filter(
        (a) =>
          !(
            a.alarmLabel === alarm.alarmLabel &&
            a.alarmHour === alarm.alarmHour &&
            a.alarmMinute === alarm.alarmMinute
          )
      );

      await actor.saveCallerUserProfile({ ...profile, alarms: updatedAlarms });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alarms'] });
      toast.success('Alarm deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete alarm: ${error.message}`);
    },
  });
}

export function useToggleAlarm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alarm: AlarmEntry) => {
      if (!actor) throw new Error('Actor not available');
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      const updatedAlarms = profile.alarms.map((a) =>
        a.alarmLabel === alarm.alarmLabel &&
        a.alarmHour === alarm.alarmHour &&
        a.alarmMinute === alarm.alarmMinute
          ? { ...a, enabled: !a.enabled }
          : a
      );

      await actor.saveCallerUserProfile({ ...profile, alarms: updatedAlarms });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alarms'] });
    },
    onError: (error: Error) => {
      toast.error(`Failed to toggle alarm: ${error.message}`);
    },
  });
}

export function useDashboardSummary() {
  const { data: activities } = useGetActivityLogs();
  const { data: sleepLogs } = useGetSleepLogs();
  const { data: alarms } = useGetAlarms();
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['dashboardSummary', activities, sleepLogs, alarms],
    queryFn: async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayNano = BigInt(today.getTime()) * BigInt(1_000_000);

      const todayActivitiesCount =
        activities?.filter((a) => a.activityTime >= todayNano).length || 0;
      const totalActivitiesCount = activities?.length || 0;

      const lastSleepDuration =
        sleepLogs && sleepLogs.length > 0
          ? Number(sleepLogs[sleepLogs.length - 1].sleepEnd - sleepLogs[sleepLogs.length - 1].sleepStart) /
            1_000_000_000 /
            3600
          : null;

      const avgSleepDuration =
        sleepLogs && sleepLogs.length > 0
          ? sleepLogs
              .slice(-7)
              .reduce(
                (sum, log) => sum + Number(log.sleepEnd - log.sleepStart) / 1_000_000_000 / 3600,
                0
              ) / Math.min(sleepLogs.length, 7)
          : null;

      const enabledAlarms = alarms?.filter((a) => a.enabled) || [];
      const nextAlarm = enabledAlarms.length > 0 ? enabledAlarms[0] : null;
      const nextAlarmTime = nextAlarm
        ? `${String(nextAlarm.alarmHour).padStart(2, '0')}:${String(nextAlarm.alarmMinute).padStart(2, '0')}`
        : null;

      return {
        todayActivitiesCount,
        totalActivitiesCount,
        lastSleepDuration,
        avgSleepDuration,
        nextAlarmTime,
        activeAlarmsCount: enabledAlarms.length,
        totalSleepLogsCount: sleepLogs?.length || 0,
      };
    },
    enabled: !!actor && !actorFetching,
  });
}
