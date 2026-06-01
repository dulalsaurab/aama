import React from 'react';
import { ScrollView, Text, View, StyleSheet, useColorScheme } from 'react-native';
import { useAppStore } from '../../lib/store';
import { useAuthStore } from '../../lib/authStore';
import { getWeekData } from '../../lib/content';
import { t } from '../../lib/i18n';
import { formatGestationalAge, calculateGestationalAge } from '../../lib/date';
import { GrowthRing } from '../../components/ui/GrowthRing';
import { SizeCard } from '../../components/ui/SizeCard';
import { DevelopmentBullets } from '../../components/ui/DevelopmentBullets';
import { ScanGallery } from '../../components/ui/ScanGallery';
import { NutritionSpotlight } from '../../components/ui/NutritionSpotlight';
import { colors, spacing, fontSize as fs, borderRadius } from '../../lib/theme';

export default function GrowthScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { currentWeek, dayOfWeek, language, scanData, role } = useAppStore();
  const { user } = useAuthStore();
  const weekData = getWeekData(currentWeek, language);
  const gestationalAge = scanData
    ? calculateGestationalAge(new Date(scanData.scanDate), scanData.scanWeeks, scanData.scanDays)
    : null;

  const firstName = user?.name?.split(' ')[0];
  let welcomeText = t('welcome.default', language);
  if (role && firstName && user?.id !== 'guest') {
    welcomeText = t(`welcome.${role}Name`, language, { name: firstName });
  } else if (role) {
    welcomeText = t(`welcome.${role}`, language);
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.welcomeBanner, { color: theme.rose }]}>
        {welcomeText} 🌸
      </Text>
      <Text style={[styles.headerTitle, { color: theme.text }]}>
        {t('growth.title', language)}
      </Text>
      {gestationalAge && (
        <View style={[styles.gaBadge, { backgroundColor: theme.lavenderSoft }]}>
          <Text style={[styles.gaLabel, { color: theme.textSecondary }]}>
            {t('growth.scanAge', language)}
          </Text>
          <Text style={[styles.gaValue, { color: theme.accent }]}>
            {formatGestationalAge(gestationalAge)}
          </Text>
        </View>
      )}
      <GrowthRing currentWeek={currentWeek} />
      <SizeCard
        sizeComparison={weekData.sizeComparison}
        weightGrams={weekData.weightGrams}
        lengthCm={weekData.lengthCm}
      />
      <NutritionSpotlight week={currentWeek} day={dayOfWeek} />
      <DevelopmentBullets
        bullets={weekData.developmentBullets}
        weeklySummary={weekData.weeklySummary}
        maternalChanges={weekData.maternalChanges}
        week={currentWeek}
      />
      <ScanGallery currentWeek={currentWeek} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: spacing.lg, paddingBottom: spacing.xxl + 20 },
  welcomeBanner: { fontSize: fs.md, fontWeight: '600', textAlign: 'center', marginBottom: spacing.xs },
  headerTitle: { fontSize: 30, fontWeight: '300', textAlign: 'center', letterSpacing: 0.5 },
  gaBadge: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.full, marginTop: spacing.xs, gap: 6 },
  gaLabel: { fontSize: fs.sm, fontWeight: '500' },
  gaValue: { fontSize: fs.md, fontWeight: '700', letterSpacing: 0.5 },
});
