import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  DUE_DATE: 'pregnancy_app_due_date',
  ONBOARDED: 'pregnancy_app_onboarded',
  UNITS: 'pregnancy_app_units',
  THEME: 'pregnancy_app_theme',
  NOTIFICATION_ENABLED: 'pregnancy_app_notif_enabled',
  NOTIFICATION_HOUR: 'pregnancy_app_notif_hour',
  NOTIFICATION_MINUTE: 'pregnancy_app_notif_minute',
} as const;

export async function getDueDate(): Promise<Date | null> {
  const val = await AsyncStorage.getItem(KEYS.DUE_DATE);
  return val ? new Date(val) : null;
}

export async function setDueDate(date: Date): Promise<void> {
  await AsyncStorage.setItem(KEYS.DUE_DATE, date.toISOString());
}

export async function getOnboarded(): Promise<boolean> {
  const val = await AsyncStorage.getItem(KEYS.ONBOARDED);
  return val === 'true';
}

export async function setOnboarded(value: boolean): Promise<void> {
  await AsyncStorage.setItem(KEYS.ONBOARDED, value.toString());
}

export async function getUnits(): Promise<'metric' | 'imperial'> {
  const val = await AsyncStorage.getItem(KEYS.UNITS);
  return val === 'imperial' ? 'imperial' : 'metric';
}

export async function setUnits(units: 'metric' | 'imperial'): Promise<void> {
  await AsyncStorage.setItem(KEYS.UNITS, units);
}

export async function getTheme(): Promise<'light' | 'dark' | 'system'> {
  const val = await AsyncStorage.getItem(KEYS.THEME);
  if (val === 'light' || val === 'dark') return val;
  return 'system';
}

export async function setTheme(theme: 'light' | 'dark' | 'system'): Promise<void> {
  await AsyncStorage.setItem(KEYS.THEME, theme);
}

export async function getNotificationSettings(): Promise<{
  enabled: boolean;
  hour: number;
  minute: number;
}> {
  const enabled = await AsyncStorage.getItem(KEYS.NOTIFICATION_ENABLED);
  const hour = await AsyncStorage.getItem(KEYS.NOTIFICATION_HOUR);
  const minute = await AsyncStorage.getItem(KEYS.NOTIFICATION_MINUTE);
  return {
    enabled: enabled === 'true',
    hour: hour ? parseInt(hour, 10) : 8,
    minute: minute ? parseInt(minute, 10) : 0,
  };
}

export async function setNotificationSettings(settings: {
  enabled: boolean;
  hour: number;
  minute: number;
}): Promise<void> {
  await AsyncStorage.setItem(KEYS.NOTIFICATION_ENABLED, settings.enabled.toString());
  await AsyncStorage.setItem(KEYS.NOTIFICATION_HOUR, settings.hour.toString());
  await AsyncStorage.setItem(KEYS.NOTIFICATION_MINUTE, settings.minute.toString());
}
