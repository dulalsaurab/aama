import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, useColorScheme, Platform, TextInput, Alert, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import * as MailComposer from 'expo-mail-composer';
import { useAppStore } from '../lib/store';
import { useAuthStore } from '../lib/authStore';
import { t } from '../lib/i18n';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { getTrimester } from '../lib/date';
import { Language } from '../lib/i18n';

const MOODS = [
  { emoji: '😍', label: 'Love it', value: 'love' },
  { emoji: '😊', label: 'Good', value: 'good' },
  { emoji: '😐', label: 'Okay', value: 'okay' },
  { emoji: '😕', label: 'Needs work', value: 'needs_work' },
  { emoji: '😢', label: 'Frustrated', value: 'frustrated' },
] as const;

function FeedbackModal({ visible, onClose, theme, language, currentWeek }: {
  visible: boolean; onClose: () => void; theme: any; language: Language; currentWeek: number;
}) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const handleSend = async () => {
    const available = await MailComposer.isAvailableAsync();
    if (!available) {
      Alert.alert(t('feedback.title', language), t('feedback.noEmail', language));
      return;
    }

    const trimester = getTrimester(currentWeek);
    const moodLabel = MOODS.find(m => m.value === selectedMood)?.emoji || '';
    const subject = `Aama Feedback ${moodLabel} — Week ${currentWeek}`;
    const body = [
      `Mood: ${moodLabel} ${selectedMood || 'not selected'}`,
      `Week: ${currentWeek} (Trimester ${trimester})`,
      `Language: ${language}`,
      `Platform: ${Platform.OS}`,
      '',
      '---',
      '',
      message || '(no message)',
    ].join('\n');

    await MailComposer.composeAsync({
      recipients: ['monikashah0627@gmail.com'],
      subject,
      body,
    });

    setSelectedMood(null);
    setMessage('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={feedbackStyles.overlay}>
        <View style={[feedbackStyles.card, { backgroundColor: theme.card }]}>
          <Text style={[feedbackStyles.title, { color: theme.text }]}>
            {t('feedback.title', language)}
          </Text>

          <Text style={[feedbackStyles.moodLabel, { color: theme.textSecondary }]}>
            {t('feedback.mood', language)}
          </Text>
          <View style={feedbackStyles.moodRow}>
            {MOODS.map((mood) => (
              <Pressable
                key={mood.value}
                onPress={() => setSelectedMood(mood.value)}
                style={[
                  feedbackStyles.moodBtn,
                  { backgroundColor: selectedMood === mood.value ? theme.lavenderSoft : theme.background, borderColor: selectedMood === mood.value ? theme.accent : theme.border },
                ]}
              >
                <Text style={feedbackStyles.moodEmoji}>{mood.emoji}</Text>
              </Pressable>
            ))}
          </View>

          <TextInput
            style={[feedbackStyles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
            placeholder={t('feedback.placeholder', language)}
            placeholderTextColor={theme.textSecondary}
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <View style={feedbackStyles.actions}>
            <Pressable
              style={[feedbackStyles.actionBtn, { backgroundColor: theme.background, borderColor: theme.border, borderWidth: 1 }]}
              onPress={() => { setSelectedMood(null); setMessage(''); onClose(); }}
            >
              <Text style={[feedbackStyles.actionText, { color: theme.textSecondary }]}>
                {t('feedback.cancel', language)}
              </Text>
            </Pressable>
            <Pressable
              style={[feedbackStyles.actionBtn, { backgroundColor: theme.accent }]}
              onPress={handleSend}
            >
              <Text style={[feedbackStyles.actionText, { color: '#fff' }]}>
                {t('feedback.send', language)}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function DateEditor({ value, onSave, onCancel, theme }: {
  value: Date | null; onSave: (d: Date) => void; onCancel: () => void; theme: any;
}) {
  const now = value || new Date();
  const [year, setYear] = useState(String(now.getFullYear()));
  const [month, setMonth] = useState(String(now.getMonth() + 1).padStart(2, '0'));
  const [day, setDay] = useState(String(now.getDate()).padStart(2, '0'));

  const handleSave = () => {
    const parsed = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T00:00:00`);
    if (isNaN(parsed.getTime())) {
      Alert.alert('Invalid date', 'Please enter a valid date.');
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (parsed < today) {
      Alert.alert('Past date', 'Due date should be in the future.');
      return;
    }
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 42 * 7);
    if (parsed > maxDate) {
      Alert.alert('Too far ahead', 'Due date seems too far in the future.');
      return;
    }
    onSave(parsed);
  };

  return (
    <View style={styles.dateEditor}>
      <View style={styles.dateInputRow}>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Year</Text>
          <TextInput
            style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
            value={year}
            onChangeText={setYear}
            keyboardType="number-pad"
            maxLength={4}
          />
        </View>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Month</Text>
          <TextInput
            style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
            value={month}
            onChangeText={setMonth}
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Day</Text>
          <TextInput
            style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
            value={day}
            onChangeText={setDay}
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>
      </View>
      <View style={styles.dateButtonRow}>
        <Pressable style={[styles.dateButton, { borderColor: theme.border }]} onPress={onCancel}>
          <Text style={[styles.dateButtonText, { color: theme.textSecondary }]}>Cancel</Text>
        </Pressable>
        <Pressable style={[styles.dateButton, { backgroundColor: theme.accent }]} onPress={handleSave}>
          <Text style={[styles.dateButtonText, { color: '#fff' }]}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ScanEditor({ scanData, onSave, onClear, onCancel, theme, language }: {
  scanData: { scanDate: string; scanWeeks: number; scanDays: number } | null;
  onSave: (data: { scanDate: string; scanWeeks: number; scanDays: number }) => void;
  onClear: () => void;
  onCancel: () => void;
  theme: any;
  language: Language;
}) {
  const today = new Date();
  const [scanMonth, setScanMonth] = useState(scanData ? new Date(scanData.scanDate).getMonth() + 1 + '' : String(today.getMonth() + 1).padStart(2, '0'));
  const [scanDay, setScanDay] = useState(scanData ? new Date(scanData.scanDate).getDate() + '' : String(today.getDate()).padStart(2, '0'));
  const [scanYear, setScanYear] = useState(scanData ? new Date(scanData.scanDate).getFullYear() + '' : String(today.getFullYear()));
  const [weeks, setWeeks] = useState(scanData ? String(scanData.scanWeeks) : '');
  const [days, setDays] = useState(scanData ? String(scanData.scanDays) : '0');

  const handleSave = () => {
    const w = parseInt(weeks, 10);
    const d = parseInt(days, 10);
    if (isNaN(w) || w < 1 || w > 42) {
      Alert.alert('Invalid', t('settings.scanWeeksError', language));
      return;
    }
    const dateStr = `${scanYear}-${scanMonth.padStart(2, '0')}-${scanDay.padStart(2, '0')}T00:00:00`;
    const parsed = new Date(dateStr);
    if (isNaN(parsed.getTime())) {
      Alert.alert('Invalid', t('settings.scanDateError', language));
      return;
    }
    onSave({ scanDate: parsed.toISOString(), scanWeeks: w, scanDays: isNaN(d) ? 0 : Math.min(6, Math.max(0, d)) });
  };

  return (
    <View style={styles.dateEditor}>
      <Text style={[styles.scanHint, { color: theme.textSecondary }]}>
        {t('settings.scanHint', language)}
      </Text>
      <Text style={[styles.dateFieldLabel, { color: theme.textSecondary, marginTop: spacing.sm }]}>
        {t('settings.scanDateLabel', language)}
      </Text>
      <View style={styles.dateInputRow}>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Year</Text>
          <TextInput style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} value={scanYear} onChangeText={setScanYear} keyboardType="number-pad" maxLength={4} />
        </View>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Month</Text>
          <TextInput style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} value={scanMonth} onChangeText={setScanMonth} keyboardType="number-pad" maxLength={2} />
        </View>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>Day</Text>
          <TextInput style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} value={scanDay} onChangeText={setScanDay} keyboardType="number-pad" maxLength={2} />
        </View>
      </View>
      <Text style={[styles.dateFieldLabel, { color: theme.textSecondary, marginTop: spacing.sm }]}>
        {t('settings.scanAgeLabel', language)}
      </Text>
      <View style={styles.dateInputRow}>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>{t('settings.weeks', language)}</Text>
          <TextInput style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} value={weeks} onChangeText={setWeeks} keyboardType="number-pad" maxLength={2} placeholder="e.g. 12" placeholderTextColor={theme.textSecondary + '60'} />
        </View>
        <View style={styles.dateField}>
          <Text style={[styles.dateFieldLabel, { color: theme.textSecondary }]}>{t('settings.days', language)}</Text>
          <TextInput style={[styles.dateInput, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]} value={days} onChangeText={setDays} keyboardType="number-pad" maxLength={1} placeholder="0-6" placeholderTextColor={theme.textSecondary + '60'} />
        </View>
      </View>
      <View style={styles.dateButtonRow}>
        {scanData && (
          <Pressable style={[styles.dateButton, { borderColor: theme.rose }]} onPress={onClear}>
            <Text style={[styles.dateButtonText, { color: theme.rose }]}>{t('settings.clear', language)}</Text>
          </Pressable>
        )}
        <Pressable style={[styles.dateButton, { borderColor: theme.border }]} onPress={onCancel}>
          <Text style={[styles.dateButtonText, { color: theme.textSecondary }]}>Cancel</Text>
        </Pressable>
        <Pressable style={[styles.dateButton, { backgroundColor: theme.accent }]} onPress={handleSave}>
          <Text style={[styles.dateButtonText, { color: '#fff' }]}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const router = useRouter();
  const { dueDate, currentWeek, units, language, scanData, gestationalAge, role, setDueDate, setUnits, setScanData, setRole } = useAppStore();
  const { user, signOut } = useAuthStore();
  const trimester = getTrimester(currentWeek);
  const [editingDate, setEditingDate] = useState(false);
  const [editingScan, setEditingScan] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.replace('/login');
  };

  const handleDateSave = async (date: Date) => {
    await setDueDate(date);
    setEditingDate(false);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={[styles.heading, { color: theme.text }]}>{t('settings.title', language)}</Text>

      {user && user.id !== 'guest' && (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>
            {t('login.signedInAs', language).toUpperCase()}
          </Text>
          <View style={styles.profileRow}>
            <View style={[styles.avatar, { backgroundColor: theme.lavenderSoft }]}>
              <Text style={styles.avatarText}>
                {user.name ? user.name.charAt(0).toUpperCase() : '?'}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              {user.name && <Text style={[styles.profileName, { color: theme.text }]}>{user.name}</Text>}
              {user.email && <Text style={[styles.profileEmail, { color: theme.textSecondary }]}>{user.email}</Text>}
              <Text style={[styles.providerBadge, { color: theme.accent }]}>
                {user.provider === 'google' ? 'Google' : 'Facebook'}
              </Text>
            </View>
          </View>
        </View>
      )}

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>
          {t('settings.pregnancy', language)}
        </Text>

        <Pressable style={styles.row} onPress={() => setEditingDate(!editingDate)}>
          <Text style={[styles.label, { color: theme.text }]}>{t('settings.dueDate', language)}</Text>
          <View style={styles.editableValue}>
            <Text style={[styles.value, { color: theme.accent }]}>
              {dueDate ? dueDate.toLocaleDateString() : t('settings.notSet', language)}
            </Text>
            <Text style={[styles.editIcon, { color: theme.textSecondary }]}>✎</Text>
          </View>
        </Pressable>

        {editingDate && (
          <DateEditor
            value={dueDate}
            onSave={handleDateSave}
            onCancel={() => setEditingDate(false)}
            theme={theme}
          />
        )}

        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>{t('settings.currentWeek', language)}</Text>
          <Text style={[styles.value, { color: theme.textSecondary }]}>
            {t('growth.weeks', language)} {currentWeek} · {t(`growth.trimester${trimester}`, language)}
          </Text>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <Pressable style={styles.row} onPress={() => setEditingScan(!editingScan)}>
          <Text style={[styles.label, { color: theme.text }]}>{t('settings.scanAge', language)}</Text>
          <View style={styles.editableValue}>
            <Text style={[styles.value, { color: scanData ? theme.accent : theme.textSecondary }]}>
              {gestationalAge ? `${gestationalAge.weeks}w ${gestationalAge.days}d` : t('settings.optional', language)}
            </Text>
            <Text style={[styles.editIcon, { color: theme.textSecondary }]}>✎</Text>
          </View>
        </Pressable>
        {editingScan && (
          <ScanEditor
            scanData={scanData}
            onSave={async (data) => { await setScanData(data); setEditingScan(false); }}
            onClear={async () => { await setScanData(null); setEditingScan(false); }}
            onCancel={() => setEditingScan(false)}
            theme={theme}
            language={language}
          />
        )}
      </View>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>
          {t('settings.preferences', language)}
        </Text>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>{t('settings.role', language)}</Text>
          <View style={[styles.unitToggle, { backgroundColor: theme.background, borderColor: theme.border }]}>
            <Pressable
              style={[styles.unitOption, role === 'mama' && { backgroundColor: theme.rose }]}
              onPress={() => setRole('mama')}
            >
              <Text style={[styles.unitText, { color: role === 'mama' ? '#fff' : theme.textSecondary }]}>
                🤰 {t('onboarding.mama', language)}
              </Text>
            </Pressable>
            <Pressable
              style={[styles.unitOption, role === 'papa' && { backgroundColor: theme.accent }]}
              onPress={() => setRole('papa')}
            >
              <Text style={[styles.unitText, { color: role === 'papa' ? '#fff' : theme.textSecondary }]}>
                👨‍👧 {t('onboarding.papa', language)}
              </Text>
            </Pressable>
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <Pressable style={styles.row} onPress={() => setUnits(units === 'metric' ? 'imperial' : 'metric')}>
          <Text style={[styles.label, { color: theme.text }]}>{t('settings.units', language)}</Text>
          <View style={[styles.unitToggle, { backgroundColor: theme.background, borderColor: theme.border }]}>
            <View style={[
              styles.unitOption,
              units === 'metric' && { backgroundColor: theme.accent },
            ]}>
              <Text style={[styles.unitText, { color: units === 'metric' ? '#fff' : theme.textSecondary }]}>
                {t('settings.metric', language)}
              </Text>
            </View>
            <View style={[
              styles.unitOption,
              units === 'imperial' && { backgroundColor: theme.accent },
            ]}>
              <Text style={[styles.unitText, { color: units === 'imperial' ? '#fff' : theme.textSecondary }]}>
                {t('settings.imperial', language)}
              </Text>
            </View>
          </View>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>
          {t('settings.about', language)}
        </Text>
        <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
          {t('settings.disclaimerFull', language)}
        </Text>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <Text style={[styles.version, { color: theme.textSecondary }]}>
          {t('settings.version', language)}
        </Text>
      </View>

      <Pressable
        style={[styles.feedbackButton, { backgroundColor: theme.lavenderSoft, borderColor: theme.accent }]}
        onPress={() => setShowFeedback(true)}
      >
        <Text style={styles.feedbackEmoji}>💬</Text>
        <Text style={[styles.feedbackText, { color: theme.accent }]}>
          {t('feedback.button', language)}
        </Text>
      </Pressable>

      <Pressable style={[styles.signOutButton, { backgroundColor: theme.roseSoft, borderColor: theme.rose }]} onPress={handleSignOut}>
        <Text style={[styles.signOutText, { color: theme.rose }]}>{t('login.signOut', language)}</Text>
      </Pressable>

      <Pressable style={[styles.backButton, { borderColor: theme.border }]} onPress={() => router.back()}>
        <Text style={[styles.backButtonText, { color: theme.accent }]}>{t('settings.done', language)}</Text>
      </Pressable>

      <FeedbackModal
        visible={showFeedback}
        onClose={() => setShowFeedback(false)}
        theme={theme}
        language={language}
        currentWeek={currentWeek}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: 60, paddingBottom: spacing.xxl, paddingHorizontal: spacing.md },
  heading: { fontSize: fontSize.xl, fontWeight: '700', marginBottom: spacing.lg },
  card: { borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1 },
  cardTitle: { fontSize: fontSize.sm - 2, fontWeight: '600', letterSpacing: 1, marginBottom: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  label: { fontSize: fontSize.md },
  value: { fontSize: fontSize.md },
  editableValue: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  editIcon: { fontSize: 16 },
  divider: { height: 1, marginVertical: spacing.sm },
  disclaimer: { fontSize: fontSize.sm, lineHeight: 20 },
  version: { fontSize: fontSize.sm, textAlign: 'center', marginTop: spacing.xs },
  backButton: { borderRadius: borderRadius.lg, borderWidth: 1, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.md },
  backButtonText: { fontSize: fontSize.lg, fontWeight: '600' },

  dateEditor: { marginTop: spacing.sm, marginBottom: spacing.xs },
  dateInputRow: { flexDirection: 'row', gap: spacing.sm },
  dateField: { flex: 1 },
  dateFieldLabel: { fontSize: 11, fontWeight: '600', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  dateInput: {
    borderWidth: 1,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs + 2,
    fontSize: fontSize.md,
    textAlign: 'center',
  },
  dateButtonRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  dateButton: {
    flex: 1,
    paddingVertical: spacing.xs + 4,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  dateButtonText: { fontSize: fontSize.sm, fontWeight: '600' },

  unitToggle: {
    flexDirection: 'row',
    borderRadius: borderRadius.full,
    borderWidth: 1,
    overflow: 'hidden',
  },
  unitOption: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  unitText: { fontSize: fontSize.sm - 1, fontWeight: '600' },

  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: spacing.sm },
  avatarText: { fontSize: 20, fontWeight: '600' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: fontSize.md, fontWeight: '600' },
  profileEmail: { fontSize: fontSize.sm, marginTop: 2 },
  providerBadge: { fontSize: 11, fontWeight: '600', marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.5 },

  signOutButton: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    paddingVertical: spacing.md - 2,
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  signOutText: { fontSize: fontSize.md, fontWeight: '600' },
  scanHint: { fontSize: 12, lineHeight: 18, fontStyle: 'italic', marginBottom: spacing.xs },

  feedbackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    paddingVertical: spacing.md,
    marginBottom: spacing.xs,
  },
  feedbackEmoji: { fontSize: 20 },
  feedbackText: { fontSize: fontSize.md, fontWeight: '600' },
});

const feedbackStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  card: {
    borderTopLeftRadius: borderRadius.lg + 4,
    borderTopRightRadius: borderRadius.lg + 4,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  moodLabel: {
    fontSize: fontSize.sm,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  moodBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodEmoji: { fontSize: 26 },
  input: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.md,
    minHeight: 100,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  actionText: {
    fontSize: fontSize.md,
    fontWeight: '600',
  },
});
