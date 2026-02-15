import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // AlarmEntry type
  public type AlarmEntry = {
    alarmLabel : Text;
    enabled : Bool;
    alsoRingHoursLater : Bool;
    alarmDay : ?Nat8; // 0-6 (Sunday-Saturday)
    alarmHour : Nat8; // 0-23
    alarmMinute : Nat8; // 0-59
  };

  // SleepLog type
  public type SleepLog = {
    sleepStart : Time.Time;
    sleepEnd : Time.Time;
  };

  // ActivityLog type
  public type ActivityLog = {
    activityName : Text;
    activityTime : Time.Time;
    duration : Nat;
    amountOrNotes : Text;
  };

  // Notification types
  public type NotificationData = {
    message : Text;
    createdAt : Time.Time;
    expiresAt : Time.Time;
  };

  public type Token = Text; // Alias for tokens

  // User-specific data type
  public type UserProfile = {
    alarms : [AlarmEntry];
    sleepLogs : [SleepLog];
    activityLogs : [ActivityLog];
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Notifications
  let acknowledgmentTokens = Map.empty<Token, NotificationData>();

  // Required profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Alarms
  public shared ({ caller }) func addAlarm(alarm : AlarmEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add alarms");
    };
    let profile = getOrCreateProfile(caller);
    let updatedAlarms = profile.alarms.concat([alarm]);
    updateProfile(caller, { profile with alarms = updatedAlarms });
  };

  public shared ({ caller }) func disableAlarm(alarmLabel : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can disable alarms");
    };
    let profile = getOrCreateProfile(caller);
    let updatedAlarms = profile.alarms.map(
      func(alarm) {
        if (alarm.alarmLabel == alarmLabel) {
          { alarm with enabled = false };
        } else {
          alarm;
        };
      }
    );
    updateProfile(caller, { profile with alarms = updatedAlarms });
  };

  // Sleep Logs
  public shared ({ caller }) func addSleepLog(log : SleepLog) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add sleep logs");
    };
    let profile = getOrCreateProfile(caller);
    let updatedLogs = profile.sleepLogs.concat([log]);
    updateProfile(caller, { profile with sleepLogs = updatedLogs });
  };

  // Activity Logs
  public shared ({ caller }) func addActivity(log : ActivityLog) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add activities");
    };
    let profile = getOrCreateProfile(caller);
    let updatedLogs = profile.activityLogs.concat([log]);
    updateProfile(caller, { profile with activityLogs = updatedLogs });
  };

  // Helper functions
  func getOrCreateProfile(user : Principal) : UserProfile {
    switch (userProfiles.get(user)) {
      case (null) {
        let newProfile = {
          alarms = [];
          sleepLogs = [];
          activityLogs = [];
        };
        userProfiles.add(user, newProfile);
        newProfile;
      };
      case (?profile) { profile };
    };
  };

  func updateProfile(user : Principal, profile : UserProfile) {
    userProfiles.add(user, profile);
  };

  // Fetching functions
  public query ({ caller }) func getAlarms() : async [AlarmEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view alarms");
    };
    getOrCreateProfile(caller).alarms;
  };

  public query ({ caller }) func getSleepLogs() : async [SleepLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view sleep logs");
    };
    getOrCreateProfile(caller).sleepLogs;
  };

  public query ({ caller }) func getActivityLogs() : async [ActivityLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view activity logs");
    };
    getOrCreateProfile(caller).activityLogs;
  };

  // Notifications
  public shared ({ caller }) func acknowledgeNotification(token : Token, _timestamp : Time.Time) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can acknowledge notifications");
    };
    let exists = acknowledgmentTokens.containsKey(token);
    if (not exists) {
      Runtime.trap("Invalid token");
    };
    acknowledgmentTokens.remove(token);
  };

  public query ({ caller }) func isTokenValid(token : Token) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check token validity");
    };
    acknowledgmentTokens.containsKey(token);
  };

  // Token management
  func storeToken(token : Token, data : NotificationData) {
    acknowledgmentTokens.add(token, data);
  };
};
