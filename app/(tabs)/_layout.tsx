import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs, useRouter } from 'expo-router';
import { Pressable, useColorScheme } from 'react-native';
import { colors } from '../../lib/theme';
import { useAppStore } from '../../lib/store';
import { t } from '../../lib/i18n';
import { LanguageToggle } from '../../components/ui/LanguageToggle';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={22} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const router = useRouter();
  const { language } = useAppStore();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.tabBar,
          borderTopColor: theme.border,
        },
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        headerLeft: () => <LanguageToggle />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.growth', language),
          tabBarIcon: ({ color }) => <TabBarIcon name="heart" color={color} />,
          headerRight: () => (
            <Pressable onPress={() => router.push('/settings')}>
              <FontAwesome
                name="gear"
                size={22}
                color={theme.textSecondary}
                style={{ marginRight: 16 }}
              />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="insight"
        options={{
          title: t('tab.daily', language),
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="sun-o" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="nourish"
        options={{
          title: t('tab.nourish', language),
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="leaf" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: t('tab.reminders', language),
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="bell" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
