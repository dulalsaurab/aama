import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Pressable, Platform, useColorScheme,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useAppStore, Role } from '../lib/store';
import { t } from '../lib/i18n';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { LanguageToggle } from '../components/ui/LanguageToggle';

type Step = 'welcome' | 'role' | 'duedate';

export default function OnboardingScreen() {
  const router = useRouter();
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language, setDueDate, completeOnboarding, setRole } = useAppStore();

  const [step, setStep] = useState<Step>('welcome');
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 6);
    return d;
  });

  const handleDateChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (date) setSelectedDate(date);
  };

  const handleFinish = async () => {
    await setDueDate(selectedDate);
    await completeOnboarding();
    router.replace('/(tabs)');
  };

  if (step === 'welcome') {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.langRow}>
          <LanguageToggle />
        </View>
        <View style={styles.content}>
          <Text style={styles.welcomeEmoji}>🌸</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            {t('onboarding.appName', language)}
          </Text>
          <Text style={[styles.tagline, { color: theme.rose }]}>
            {t('onboarding.tagline', language)}
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {t('onboarding.welcome', language)}
          </Text>
          <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
            {t('onboarding.disclaimer', language)}
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.button, { backgroundColor: theme.rose, opacity: pressed ? 0.85 : 1 }]}
          onPress={() => setStep('role')}
        >
          <Text style={styles.buttonText}>{t('onboarding.begin', language)}</Text>
        </Pressable>
      </View>
    );
  }

  if (step === 'role') {
    const handleRole = async (role: Role) => {
      await setRole(role);
      setStep('duedate');
    };

    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.langRow}>
          <LanguageToggle />
        </View>
        <View style={styles.content}>
          <Text style={styles.welcomeEmoji}>👶</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            {t('onboarding.roleTitle', language)}
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {t('onboarding.roleSub', language)}
          </Text>
          <View style={styles.roleRow}>
            <Pressable
              style={({ pressed }) => [styles.roleCard, { backgroundColor: '#FFF0F5', borderColor: theme.rose, opacity: pressed ? 0.85 : 1 }]}
              onPress={() => handleRole('mama')}
            >
              <Text style={styles.roleEmoji}>🤰</Text>
              <Text style={[styles.roleLabel, { color: theme.rose }]}>
                {t('onboarding.mama', language)}
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.roleCard, { backgroundColor: '#F0F4FF', borderColor: theme.accent, opacity: pressed ? 0.85 : 1 }]}
              onPress={() => handleRole('papa')}
            >
              <Text style={styles.roleEmoji}>👨‍👧</Text>
              <Text style={[styles.roleLabel, { color: theme.accent }]}>
                {t('onboarding.papa', language)}
              </Text>
            </Pressable>
          </View>
        </View>
        <View />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.langRow}>
        <LanguageToggle />
      </View>
      <View style={styles.content}>
        <Text style={styles.welcomeEmoji}>📅</Text>
        <Text style={[styles.title, { color: theme.text }]}>
          {t('onboarding.dueDateTitle', language)}
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {t('onboarding.dueDateSub', language)}
        </Text>
        <View style={styles.pickerContainer}>
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
            minimumDate={new Date()}
            maximumDate={(() => { const d = new Date(); d.setMonth(d.getMonth() + 10); return d; })()}
          />
        </View>
      </View>
      <Pressable
        style={({ pressed }) => [styles.button, { backgroundColor: theme.accent, opacity: pressed ? 0.85 : 1 }]}
        onPress={handleFinish}
      >
        <Text style={styles.buttonText}>{t('onboarding.ready', language)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: 60, paddingBottom: 60 },
  langRow: { alignItems: 'flex-end', marginBottom: spacing.md },
  content: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  welcomeEmoji: { fontSize: 72, marginBottom: spacing.md },
  title: { fontSize: 34, fontWeight: '700', textAlign: 'center', marginBottom: spacing.xs, letterSpacing: 0.5 },
  tagline: { fontSize: fontSize.md, fontStyle: 'italic', marginBottom: spacing.lg },
  subtitle: { fontSize: fontSize.md, textAlign: 'center', lineHeight: 26, paddingHorizontal: spacing.md },
  disclaimer: { fontSize: 12, textAlign: 'center', marginTop: spacing.xxl, paddingHorizontal: spacing.lg, lineHeight: 18, opacity: 0.7 },
  pickerContainer: { marginTop: spacing.xl, alignItems: 'center' },
  button: {
    paddingVertical: 18, borderRadius: borderRadius.full, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  buttonText: { fontSize: fontSize.lg, fontWeight: '600', color: '#FFFFFF', letterSpacing: 0.3 },
  roleRow: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.xxl },
  roleCard: {
    alignItems: 'center', justifyContent: 'center', width: 140, height: 160,
    borderRadius: borderRadius.lg, borderWidth: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  roleEmoji: { fontSize: 48, marginBottom: spacing.sm },
  roleLabel: { fontSize: fontSize.lg, fontWeight: '700' },
});
