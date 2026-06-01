import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = 'pregnancy_app_auth';

export interface AuthUser {
  id: string;
  name: string | null;
  email: string | null;
  photo: string | null;
  provider: 'google' | 'facebook' | 'tiktok';
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  initialize: () => Promise<void>;
  signIn: (user: AuthUser) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  initialize: async () => {
    try {
      const raw = await AsyncStorage.getItem(AUTH_KEY);
      if (raw) {
        set({ user: JSON.parse(raw), loading: false });
      } else {
        set({ loading: false });
      }
    } catch {
      set({ loading: false });
    }
  },

  signIn: async (user: AuthUser) => {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
    set({ user });
  },

  signOut: async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    set({ user: null });
  },
}));
