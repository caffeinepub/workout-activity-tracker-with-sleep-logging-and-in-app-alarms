import { useEffect, useState } from 'react';
import { useGetAlarms } from '../../hooks/useQueries';
import { AlarmRingingDialog } from '../../components/alarms/AlarmRingingDialog';
import type { AlarmEntry } from '../../backend';

export function AlarmScheduler() {
  const { data: alarms } = useGetAlarms();
  const [ringingAlarm, setRingingAlarm] = useState<AlarmEntry | null>(null);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  useEffect(() => {
    if (!alarms || alarms.length === 0) return;

    const checkAlarms = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      const triggeredAlarm = alarms.find(
        (alarm) =>
          alarm.enabled &&
          alarm.alarmHour === currentHour &&
          alarm.alarmMinute === currentMinute
      );

      if (triggeredAlarm && !ringingAlarm) {
        setRingingAlarm(triggeredAlarm);
        playAlarmSound();
      }
    };

    const interval = setInterval(checkAlarms, 30000);
    checkAlarms();

    return () => clearInterval(interval);
  }, [alarms, ringingAlarm]);

  const playAlarmSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      setAudioContext(ctx);

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.3;

      oscillator.start();

      setTimeout(() => {
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        oscillator.stop(ctx.currentTime + 0.5);
      }, 2000);
    } catch (error) {
      console.error('Failed to play alarm sound:', error);
    }
  };

  const handleDismiss = () => {
    setRingingAlarm(null);
    if (audioContext) {
      audioContext.close();
      setAudioContext(null);
    }
  };

  return <AlarmRingingDialog open={!!ringingAlarm} alarm={ringingAlarm} onDismiss={handleDismiss} />;
}
