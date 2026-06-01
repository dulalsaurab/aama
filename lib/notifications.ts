import { Platform } from 'react-native';
import { Reminder } from './reminders';

let Notifications: any = null;

async function loadNotifications() {
  if (Platform.OS === 'web') return null;
  if (!Notifications) {
    Notifications = await import('expo-notifications');
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  }
  return Notifications;
}

export async function requestPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    const notif = await loadNotifications();
    if (!notif) return false;
    const { status: existing } = await notif.getPermissionsAsync();
    if (existing === 'granted') return true;
    const { status } = await notif.requestPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

export async function scheduleReminder(reminder: Reminder): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const notif = await loadNotifications();
    if (!notif) return;
    for (const hour of reminder.hours) {
      await notif.scheduleNotificationAsync({
        content: {
          title: `${reminder.icon} ${reminder.title}`,
          body: reminder.body,
          sound: true,
          data: { reminderId: reminder.id },
        },
        trigger: {
          type: notif.SchedulableTriggerInputTypes.DAILY,
          hour,
          minute: 0,
        },
      });
    }
  } catch {
    // Notifications not available
  }
}

export async function cancelReminder(reminderId: string): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const notif = await loadNotifications();
    if (!notif) return;
    const scheduled = await notif.getAllScheduledNotificationsAsync();
    for (const n of scheduled) {
      if (n.content.data?.reminderId === reminderId) {
        await notif.cancelScheduledNotificationAsync(n.identifier);
      }
    }
  } catch {
    // Notifications not available
  }
}

export async function rescheduleAllReminders(reminders: Reminder[]): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const notif = await loadNotifications();
    if (!notif) return;
    await notif.cancelAllScheduledNotificationsAsync();
    const enabled = reminders.filter((r) => r.enabled);
    for (const reminder of enabled) {
      await scheduleReminder(reminder);
    }
  } catch {
    // Notifications not available
  }
}

export async function getScheduledCount(): Promise<number> {
  if (Platform.OS === 'web') return 0;
  try {
    const notif = await loadNotifications();
    if (!notif) return 0;
    const scheduled = await notif.getAllScheduledNotificationsAsync();
    return scheduled.length;
  } catch {
    return 0;
  }
}
