import React, { useEffect, useRef } from 'react';
import { AppState as RNAppState } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useAppStore } from '../lib/store';
import { useAuthStore } from '../lib/authStore';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  const { loading: appLoading, onboarded, initialize: initApp, refresh } = useAppStore();
  const { user, loading: authLoading, initialize: initAuth } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  const appStateRef = useRef(RNAppState.currentState);

  useEffect(() => {
    initApp();
    initAuth();
  }, []);

  useEffect(() => {
    const sub = RNAppState.addEventListener('change', (nextState) => {
      if (appStateRef.current.match(/inactive|background/) && nextState === 'active') {
        refresh();
      }
      appStateRef.current = nextState;
    });
    return () => sub.remove();
  }, [refresh]);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  const isReady = loaded && !appLoading && !authLoading;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;

    const inLogin = segments[0] === 'login';
    const inOnboarding = segments[0] === 'onboarding';

    if (!user && !inLogin) {
      router.replace('/login');
    } else if (user && !onboarded && !inOnboarding) {
      router.replace('/onboarding');
    } else if (user && onboarded && (inLogin || inOnboarding)) {
      router.replace('/(tabs)');
    }
  }, [isReady, user, onboarded, segments]);

  if (!isReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="settings" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
