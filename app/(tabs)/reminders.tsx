import React, { useEffect, useState } from 'react';
import {
  ScrollView, View, Text, StyleSheet, Pressable, Switch, useColorScheme,
} from 'react-native';
import { useReminderStore } from '../../lib/reminderStore';
import { useAppStore } from '../../lib/store';
import { CATEGORY_INFO, Reminder } from '../../lib/reminders';
import { getTrimester } from '../../lib/date';
import { t, Language } from '../../lib/i18n';
import { reminderNe } from '../../lib/reminderTranslations';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';

const CATEGORY_ORDER = ['medical', 'hydration', 'nutrition', 'wellness', 'movement'];

function formatHour(h: number): string {
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:00 ${period}`;
}

function ReminderRow({ reminder, onToggle, categoryColor, theme, language }: {
  reminder: Reminder; onToggle: () => void; categoryColor: string; theme: any; language: Language;
}) {
  const ne = language === 'ne' ? reminderNe[reminder.id] : undefined;
  const title = ne?.title ?? reminder.title;
  const body = ne?.body ?? reminder.body;

  return (
    <View style={[styles.reminderCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.reminderTop}>
        <Text style={styles.reminderIcon}>{reminder.icon}</Text>
        <View style={styles.reminderTextContainer}>
          <Text style={[styles.reminderTitle, { color: theme.text }]}>{title}</Text>
          <View style={styles.reminderMeta}>
            <Text style={[styles.reminderTime, { color: categoryColor }]}>
              {reminder.hours.map(formatHour).join(', ')}
            </Text>
            {reminder.type === 'week-specific' && reminder.weekRange && (
              <Text style={[styles.weekBadge, { backgroundColor: categoryColor + '20', color: categoryColor }]}>
                {language === 'ne' ? `हप्ता ${reminder.weekRange[0]}–${reminder.weekRange[1]}` : `Wk ${reminder.weekRange[0]}–${reminder.weekRange[1]}`}
              </Text>
            )}
          </View>
        </View>
        <Switch
          value={reminder.enabled}
          onValueChange={onToggle}
          trackColor={{ false: theme.progressTrack, true: categoryColor + '80' }}
          thumbColor={reminder.enabled ? categoryColor : '#ccc'}
        />
      </View>
      <Text style={[styles.reminderBody, { color: theme.textSecondary }]}>{body}</Text>
    </View>
  );
}

export default function RemindersScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { currentWeek, language } = useAppStore();
  const { reminders, permissionGranted, loading, initialize, toggleReminder } = useReminderStore();
  const [expandedSection, setExpandedSection] = useState<string | null>('week-specific');

  useEffect(() => { initialize(currentWeek); }, [currentWeek]);

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
          {t('reminders.loading', language)}
        </Text>
      </View>
    );
  }

  const trimester = getTrimester(currentWeek);
  const weekSpecific = reminders.filter((r) => r.type === 'week-specific');
  const trimesterSpecific = reminders.filter((r) => r.type === 'trimester');
  const always = reminders.filter((r) => r.type === 'always');
  const enabledCount = reminders.filter((r) => r.enabled).length;

  type SectionDef = { key: string; title: string; subtitle: string; reminders: Reminder[]; accent: string };
  const sections: SectionDef[] = [];

  if (weekSpecific.length > 0) {
    sections.push({
      key: 'week-specific',
      title: t('reminders.weekSpecific', language, { n: currentWeek }),
      subtitle: t('reminders.weekSpecificSub', language),
      reminders: weekSpecific,
      accent: theme.rose,
    });
  }

  sections.push({
    key: 'trimester',
    title: t(`reminders.trimester${trimester}`, language),
    subtitle: t(`reminders.trimester${trimester}Sub`, language),
    reminders: trimesterSpecific,
    accent: theme.gold,
  });

  sections.push({
    key: 'always',
    title: t('reminders.dailyEssentials', language),
    subtitle: t('reminders.dailyEssentialsSub', language),
    reminders: always,
    accent: theme.accent,
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: theme.text }]}>{t('reminders.title', language)}</Text>
      <Text style={[styles.subheading, { color: theme.textSecondary }]}>
        {t('reminders.subtitle', language, { n: currentWeek })}
      </Text>

      {!permissionGranted && (
        <View style={[styles.permissionBanner, { backgroundColor: theme.roseSoft, borderColor: theme.rose }]}>
          <Text style={[styles.permissionText, { color: theme.text }]}>
            {t('reminders.permissionOff', language)}
          </Text>
        </View>
      )}

      <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.summaryNumber, { color: theme.accent }]}>{enabledCount}</Text>
        <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
          {t('reminders.active', language)}
        </Text>
      </View>

      {sections.map((section) => {
        const isExpanded = expandedSection === section.key;
        const sectionEnabled = section.reminders.filter((r) => r.enabled).length;

        return (
          <View key={section.key} style={styles.section}>
            <Pressable
              onPress={() => setExpandedSection(isExpanded ? null : section.key)}
              style={[styles.sectionHeader, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}
            >
              <View style={styles.sectionHeaderLeft}>
                <View style={[styles.sectionDot, { backgroundColor: section.accent }]} />
                <View>
                  <Text style={[styles.sectionTitle, { color: theme.text }]}>{section.title}</Text>
                  <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>{section.subtitle}</Text>
                </View>
              </View>
              <View style={styles.sectionHeaderRight}>
                <Text style={[styles.sectionCount, { color: theme.textSecondary }]}>
                  {sectionEnabled}/{section.reminders.length}
                </Text>
                <Text style={[styles.chevron, { color: theme.textSecondary }]}>{isExpanded ? '▾' : '›'}</Text>
              </View>
            </Pressable>

            {isExpanded && (
              <View style={styles.sectionContent}>
                {CATEGORY_ORDER.map((cat) => {
                  const catReminders = section.reminders.filter((r) => r.category === cat);
                  if (catReminders.length === 0) return null;
                  const catInfo = CATEGORY_INFO[cat];
                  return (
                    <View key={cat}>
                      <Text style={[styles.categoryLabel, { color: catInfo.color }]}>
                        {catInfo.icon} {t(`cat.${cat}`, language)}
                      </Text>
                      {catReminders.map((reminder) => (
                        <ReminderRow key={reminder.id} reminder={reminder} onToggle={() => toggleReminder(reminder.id)} categoryColor={catInfo.color} theme={theme} language={language} />
                      ))}
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        );
      })}

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          {t('reminders.footer', language)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: spacing.lg, paddingBottom: spacing.xxl + 40 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: fontSize.md },
  heading: { fontSize: 30, fontWeight: '300', textAlign: 'center', letterSpacing: 0.5, marginBottom: spacing.xs },
  subheading: { fontSize: fontSize.sm, textAlign: 'center', fontStyle: 'italic', marginBottom: spacing.lg, paddingHorizontal: spacing.lg },
  permissionBanner: { marginHorizontal: spacing.md, marginBottom: spacing.md, padding: spacing.md, borderRadius: borderRadius.md, borderWidth: 1 },
  permissionText: { fontSize: fontSize.sm, lineHeight: 20, textAlign: 'center' },
  summaryCard: { marginHorizontal: spacing.md, marginBottom: spacing.lg, padding: spacing.lg, borderRadius: borderRadius.lg, borderWidth: 1, alignItems: 'center' },
  summaryNumber: { fontSize: 48, fontWeight: '300' },
  summaryLabel: { fontSize: fontSize.sm, marginTop: spacing.xs },
  section: { marginBottom: spacing.sm },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginHorizontal: spacing.md, padding: spacing.md + 2, borderRadius: borderRadius.lg,
    borderWidth: 1, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  sectionHeaderLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  sectionHeaderRight: { flexDirection: 'row', alignItems: 'center' },
  sectionDot: { width: 12, height: 12, borderRadius: 6, marginRight: spacing.sm },
  sectionTitle: { fontSize: fontSize.md + 1, fontWeight: '600' },
  sectionSubtitle: { fontSize: fontSize.sm - 1, marginTop: 2, maxWidth: 220 },
  sectionCount: { fontSize: fontSize.sm, marginRight: spacing.sm },
  chevron: { fontSize: 18, fontWeight: '600' },
  sectionContent: { marginTop: spacing.sm, paddingLeft: spacing.sm },
  categoryLabel: { fontSize: fontSize.sm, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginLeft: spacing.md + spacing.sm, marginTop: spacing.md, marginBottom: spacing.xs },
  reminderCard: { marginHorizontal: spacing.md, marginTop: spacing.sm, marginLeft: spacing.lg, padding: spacing.md, borderRadius: borderRadius.md, borderWidth: 1 },
  reminderTop: { flexDirection: 'row', alignItems: 'center' },
  reminderIcon: { fontSize: 24, marginRight: spacing.sm },
  reminderTextContainer: { flex: 1 },
  reminderTitle: { fontSize: fontSize.md, fontWeight: '600' },
  reminderMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 2, gap: 8 },
  reminderTime: { fontSize: fontSize.sm - 1, fontWeight: '500' },
  weekBadge: { fontSize: 11, fontWeight: '600', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  reminderBody: { fontSize: fontSize.sm, lineHeight: 20, marginTop: spacing.sm },
  footer: { marginTop: spacing.lg, paddingHorizontal: spacing.xl },
  footerText: { fontSize: 12, textAlign: 'center', lineHeight: 18, opacity: 0.7 },
});
