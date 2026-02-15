import type { Time } from '../backend';

export function dateTimeToNanoseconds(date: string, time: string): Time {
  const dateTime = new Date(`${date}T${time}`);
  return BigInt(dateTime.getTime()) * BigInt(1_000_000);
}

export function nanosecondsToDateTime(nanos: Time): { date: string; time: string } {
  const ms = Number(nanos) / 1_000_000;
  const dateObj = new Date(ms);
  const date = dateObj.toISOString().split('T')[0];
  const time = dateObj.toTimeString().slice(0, 5);
  return { date, time };
}

export function formatActivityDate(nanos: Time): string {
  const ms = Number(nanos) / 1_000_000;
  const dateObj = new Date(ms);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatAlarmTime(alarm: { alarmHour: number; alarmMinute: number }): string {
  return `${String(alarm.alarmHour).padStart(2, '0')}:${String(alarm.alarmMinute).padStart(2, '0')}`;
}
