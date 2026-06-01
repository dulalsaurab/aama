import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reminder, getRemindersForWeek } from './reminders';
import { rescheduleAllReminders, requestPermissions } from './notifications';

const OVERRIDES_KEY = 'pregnancy_app_reminder_overrides';

interface ReminderState {
  reminders: Reminder[];
  permissionGranted: boolean;
  loading: boolean;
  currentWeek: number;

  initialize: (week: number) => Promise<void>;
  toggleReminder: (id: string) => Promise<void>;
  resetToDefaults: () => Promise<void>;
}

async function loadOverrides(): Promise<Record<string, boolean>> {
  const stored = await AsyncStorage.getItem(OVERRIDES_KEY);
  return stored ? JSON.parse(stored) : {};
}

async function saveOverrides(overrides: Record<string, boolean>): Promise<void> {
  await AsyncStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
}

export const useReminderStore = create<ReminderState>((set, get) => ({
  reminders: [],
  permissionGranted: false,
  loading: true,
  currentWeek: 1,

  initialize: async (week: number) => {
    const overrides = await loadOverrides();
    const reminders = getRemindersForWeek(week, overrides);
    const permissionGranted = await requestPermissions();

    set({ reminders, permissionGranted, loading: false, currentWeek: week });

    if (permissionGranted) {
      await rescheduleAllReminders(reminders);
    }
  },

  toggleReminder: async (id: string) => {
    const { reminders, permissionGranted } = get();
    const updated = reminders.map((r) =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    );

    const overrides = await loadOverrides();
    const toggled = updated.find((r) => r.id === id);
    if (toggled) overrides[id] = toggled.enabled;
    await saveOverrides(overrides);

    set({ reminders: updated });

    if (permissionGranted) {
      await rescheduleAllReminders(updated);
    }
  },

  resetToDefaults: async () => {
    const { currentWeek, permissionGranted } = get();
    await AsyncStorage.removeItem(OVERRIDES_KEY);
    const reminders = getRemindersForWeek(currentWeek);

    set({ reminders });

    if (permissionGranted) {
      await rescheduleAllReminders(reminders);
    }
  },
}));
