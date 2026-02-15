import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SleepLog {
    sleepEnd: Time;
    sleepStart: Time;
}
export type Time = bigint;
export interface ActivityLog {
    activityName: string;
    duration: bigint;
    activityTime: Time;
    amountOrNotes: string;
}
export type Token = string;
export interface UserProfile {
    activityLogs: Array<ActivityLog>;
    alarms: Array<AlarmEntry>;
    sleepLogs: Array<SleepLog>;
}
export interface AlarmEntry {
    alarmHour: number;
    enabled: boolean;
    alsoRingHoursLater: boolean;
    alarmMinute: number;
    alarmLabel: string;
    alarmDay?: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    acknowledgeNotification(token: Token, _timestamp: Time): Promise<void>;
    addActivity(log: ActivityLog): Promise<void>;
    addAlarm(alarm: AlarmEntry): Promise<void>;
    addSleepLog(log: SleepLog): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    disableAlarm(alarmLabel: string): Promise<void>;
    getActivityLogs(): Promise<Array<ActivityLog>>;
    getAlarms(): Promise<Array<AlarmEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getSleepLogs(): Promise<Array<SleepLog>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isTokenValid(token: Token): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
