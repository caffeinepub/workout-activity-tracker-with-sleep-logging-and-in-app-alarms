import type { SleepLog, Time } from '../backend';

export function computeSleepDuration(log: SleepLog): number {
  return Number(log.sleepEnd - log.sleepStart) / 1_000_000_000 / 3600;
}

export function formatDuration(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function computeAverageSleepDuration(logs: SleepLog[], lastN: number): number | null {
  if (logs.length === 0) return null;
  const recentLogs = logs.slice(-lastN);
  const totalHours = recentLogs.reduce((sum, log) => sum + computeSleepDuration(log), 0);
  return totalHours / recentLogs.length;
}

export function formatSleepDateTime(nanos: Time): string {
  const ms = Number(nanos) / 1_000_000;
  const dateObj = new Date(ms);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
