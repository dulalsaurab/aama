import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateCurrentWeek, calculateDayOfWeek, calculateGestationalAge, GestationalAge } from './date';
import { Language } from './i18n';
import * as storage from './storage';

const LANG_KEY = 'pregnancy_app_language';
const SCAN_KEY = 'pregnancy_app_scan';
const ROLE_KEY = 'pregnancy_app_role';

export type Role = 'mama' | 'papa';

interface ScanData {
  scanDate: string;
  scanWeeks: number;
  scanDays: number;
}

interface AppState {
  dueDate: Date | null;
  currentWeek: number;
  dayOfWeek: number;
  onboarded: boolean;
  units: 'metric' | 'imperial';
  language: Language;
  loading: boolean;
  scanData: ScanData | null;
  gestationalAge: GestationalAge | null;
  role: Role | null;

  initialize: () => Promise<void>;
  refresh: () => void;
  setDueDate: (date: Date) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  setUnits: (units: 'metric' | 'imperial') => Promise<void>;
  setLanguage: (lang: Language) => Promise<void>;
  setScanData: (data: ScanData | null) => Promise<void>;
  setRole: (role: Role) => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
  dueDate: null,
  currentWeek: 1,
  dayOfWeek: 1,
  onboarded: false,
  units: 'metric',
  language: 'en',
  loading: true,
  scanData: null,
  gestationalAge: null,
  role: null,

  initialize: async () => {
    const [dueDate, onboarded, units, langVal, scanRaw, roleVal] = await Promise.all([
      storage.getDueDate(),
      storage.getOnboarded(),
      storage.getUnits(),
      AsyncStorage.getItem(LANG_KEY),
      AsyncStorage.getItem(SCAN_KEY),
      AsyncStorage.getItem(ROLE_KEY),
    ]);

    const currentWeek = dueDate ? calculateCurrentWeek(dueDate) : 1;
    const dayOfWeek = calculateDayOfWeek();
    const language: Language = langVal === 'ne' ? 'ne' : 'en';
    const scanData: ScanData | null = scanRaw ? JSON.parse(scanRaw) : null;
    const role: Role | null = (roleVal === 'mama' || roleVal === 'papa') ? roleVal : null;
    let gestationalAge: GestationalAge | null = null;
    if (scanData) {
      gestationalAge = calculateGestationalAge(
        new Date(scanData.scanDate),
        scanData.scanWeeks,
        scanData.scanDays,
      );
    }

    set({
      dueDate,
      currentWeek,
      dayOfWeek,
      onboarded,
      units,
      language,
      loading: false,
      scanData,
      gestationalAge,
      role,
    });
  },

  refresh: () => {
    const state = useAppStore.getState();
    const currentWeek = state.dueDate ? calculateCurrentWeek(state.dueDate) : state.currentWeek;
    const dayOfWeek = calculateDayOfWeek();
    let gestationalAge: GestationalAge | null = null;
    if (state.scanData) {
      gestationalAge = calculateGestationalAge(
        new Date(state.scanData.scanDate),
        state.scanData.scanWeeks,
        state.scanData.scanDays,
      );
    }
    set({ currentWeek, dayOfWeek, gestationalAge });
  },

  setDueDate: async (date: Date) => {
    await storage.setDueDate(date);
    const currentWeek = calculateCurrentWeek(date);
    set({ dueDate: date, currentWeek });
  },

  completeOnboarding: async () => {
    await storage.setOnboarded(true);
    set({ onboarded: true });
  },

  setUnits: async (units: 'metric' | 'imperial') => {
    await storage.setUnits(units);
    set({ units });
  },

  setLanguage: async (lang: Language) => {
    await AsyncStorage.setItem(LANG_KEY, lang);
    set({ language: lang });
  },

  setScanData: async (data: ScanData | null) => {
    if (data) {
      await AsyncStorage.setItem(SCAN_KEY, JSON.stringify(data));
      const gestationalAge = calculateGestationalAge(
        new Date(data.scanDate),
        data.scanWeeks,
        data.scanDays,
      );
      set({ scanData: data, gestationalAge });
    } else {
      await AsyncStorage.removeItem(SCAN_KEY);
      set({ scanData: null, gestationalAge: null });
    }
  },

  setRole: async (role: Role) => {
    await AsyncStorage.setItem(ROLE_KEY, role);
    set({ role });
  },
}));
