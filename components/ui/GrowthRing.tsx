import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { colors, fontSize, spacing } from '../../lib/theme';
import { getProgressFraction, getTrimester } from '../../lib/date';
import { useAppStore } from '../../lib/store';
import { t } from '../../lib/i18n';

interface GrowthRingProps {
  currentWeek: number;
}

export function GrowthRing({ currentWeek }: GrowthRingProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const progress = getProgressFraction(currentWeek);
  const trimester = getTrimester(currentWeek);

  const ringColor =
    trimester === 1 ? theme.accent : trimester === 2 ? theme.gold : theme.rose;

  const size = 200;
  const strokeWidth = 10;

  const trimesterLabel = t(`growth.trimester${trimester}`, language);

  const weeksLeft = 40 - currentWeek;
  const encouragementKey =
    weeksLeft > 30
      ? 'growth.justStarted'
      : weeksLeft > 20
        ? 'growth.growingBeautifully'
        : weeksLeft > 10
          ? 'growth.moreThanHalfway'
          : weeksLeft > 3
            ? 'growth.almostTime'
            : 'growth.anyDayNow';

  const weeksToGoText =
    weeksLeft > 0
      ? t('growth.weeksToGo', language, { n: weeksLeft })
      : t('growth.dueAnyDay', language);

  return (
    <View style={styles.container}>
      <View style={[styles.ringContainer, { width: size, height: size }]}>
        <View
          style={[
            styles.trackRing,
            {
              width: size, height: size, borderRadius: size / 2,
              borderWidth: strokeWidth, borderColor: theme.progressTrack,
            },
          ]}
        />
        <View
          style={[
            styles.progressRing,
            {
              width: size, height: size, borderRadius: size / 2,
              borderWidth: strokeWidth, borderColor: 'transparent',
              borderTopColor: ringColor,
              borderRightColor: progress > 0.25 ? ringColor : 'transparent',
              borderBottomColor: progress > 0.5 ? ringColor : 'transparent',
              borderLeftColor: progress > 0.75 ? ringColor : 'transparent',
              transform: [{ rotate: '-90deg' }],
            },
          ]}
        />
        <View style={styles.innerContent}>
          <Text style={[styles.weekNumber, { color: theme.text }]}>{currentWeek}</Text>
          <Text style={[styles.weekLabel, { color: theme.textSecondary }]}>
            {t('growth.weeks', language)}
          </Text>
        </View>
      </View>
      <Text style={[styles.trimesterLabel, { color: ringColor }]}>{trimesterLabel}</Text>
      <Text style={[styles.encouragement, { color: theme.textSecondary }]}>
        {t(encouragementKey, language)} · {weeksToGoText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: spacing.xl, paddingBottom: spacing.md },
  ringContainer: { justifyContent: 'center', alignItems: 'center' },
  trackRing: { position: 'absolute' },
  progressRing: { position: 'absolute' },
  innerContent: { alignItems: 'center' },
  weekNumber: { fontSize: 56, fontWeight: '300', letterSpacing: -1 },
  weekLabel: { fontSize: fontSize.md, marginTop: -6, letterSpacing: 2, textTransform: 'uppercase' },
  trimesterLabel: { fontSize: fontSize.sm, fontWeight: '600', marginTop: spacing.md, letterSpacing: 1, textTransform: 'uppercase' },
  encouragement: { fontSize: fontSize.sm, marginTop: spacing.xs, fontStyle: 'italic' },
});
