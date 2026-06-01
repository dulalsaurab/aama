import React from 'react';
import { ScrollView, Text, View, StyleSheet, useColorScheme } from 'react-native';
import { useAppStore } from '../../lib/store';
import { getDailyInsight, getResearchStudies } from '../../lib/content';
import { t } from '../../lib/i18n';
import { InsightCard } from '../../components/ui/InsightCard';
import { ResearchCard } from '../../components/ui/ResearchCard';
import { colors, spacing, fontSize } from '../../lib/theme';

export default function InsightScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { currentWeek, dayOfWeek, language } = useAppStore();
  const insight = getDailyInsight(currentWeek, dayOfWeek, language);
  const studies = getResearchStudies(currentWeek, language);
  const initialIndex = ((currentWeek - 1) * 7 + (dayOfWeek - 1)) % studies.length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.greeting, { color: theme.textSecondary }]}>
        {t(`day.${dayOfWeek}`, language)} · {t('growth.weeks', language)} {currentWeek}
      </Text>
      <Text style={[styles.heading, { color: theme.text }]}>
        {t('insight.title', language)}
      </Text>
      <Text style={[styles.subheading, { color: theme.textSecondary }]}>
        {t('insight.subtitle', language)}
      </Text>

      <View>
        <InsightCard
          icon="🤍"
          title={t('insight.bodySignal', language)}
          body={insight.bodySignal}
          accentColor={theme.rose}
          softColor={theme.roseSoft}
        />
        <InsightCard
          icon="🌿"
          title={t('insight.mindAnchor', language)}
          body={insight.mindAnchor}
          accentColor={theme.accent}
          softColor={theme.lavenderSoft}
        />
        <InsightCard
          icon="✨"
          title={t('insight.tinyAction', language)}
          body={insight.tinyAction}
          accentColor={theme.gold}
          softColor={theme.goldSoft}
        />
        <ResearchCard studies={studies} initialIndex={initialIndex} language={language} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: spacing.xl, paddingBottom: spacing.xxl + 20 },
  greeting: { fontSize: fontSize.sm, textAlign: 'center', letterSpacing: 1, textTransform: 'uppercase', marginBottom: spacing.xs },
  heading: { fontSize: 30, fontWeight: '300', textAlign: 'center', letterSpacing: 0.5, marginBottom: spacing.xs },
  subheading: { fontSize: fontSize.sm, textAlign: 'center', fontStyle: 'italic', marginBottom: spacing.lg + spacing.sm },
});
