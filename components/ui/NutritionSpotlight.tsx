import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme } from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';
import { useAppStore } from '../../lib/store';
import { getDailyResearch } from '../../lib/content';
import { t } from '../../lib/i18n';

interface NutritionSpotlightProps {
  week: number;
  day: number;
}

export function NutritionSpotlight({ week, day }: NutritionSpotlightProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const [expanded, setExpanded] = useState(false);

  const study = getDailyResearch(week, day, language);

  return (
    <Pressable onPress={() => setExpanded(!expanded)}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: theme.goldSoft }]}>
            <Text style={styles.badgeIcon}>💡</Text>
          </View>
          <Text style={[styles.label, { color: theme.gold }]}>
            {t('nutrition.didYouKnow', language)}
          </Text>
        </View>

        <View style={styles.nutrientRow}>
          <Text style={styles.nutrientIcon}>{study.icon}</Text>
          <View style={[styles.nutrientPill, { backgroundColor: theme.lavenderSoft }]}>
            <Text style={[styles.nutrientName, { color: theme.accent }]}>{study.nutrient}</Text>
          </View>
        </View>

        <Text style={[styles.finding, { color: theme.text }]}>
          {study.finding}
        </Text>

        {expanded && (
          <View style={styles.expandedContent}>
            <View style={[styles.foodTipBox, { backgroundColor: theme.goldSoft }]}>
              <Text style={styles.foodTipIcon}>🍽️</Text>
              <View style={styles.foodTipContent}>
                <Text style={[styles.foodTipLabel, { color: theme.gold }]}>
                  {t('nutrition.tryToday', language)}
                </Text>
                <Text style={[styles.foodTipText, { color: theme.text }]}>
                  {study.foodTip}
                </Text>
              </View>
            </View>

            <View style={styles.sourceRow}>
              <Text style={[styles.sourceLabel, { color: theme.textSecondary }]}>
                {t('nutrition.source', language)}:
              </Text>
              <Text style={[styles.sourceText, { color: theme.textSecondary }]} numberOfLines={2}>
                {study.citation} — {study.journal} ({study.year})
              </Text>
            </View>
          </View>
        )}

        <View style={styles.tapHint}>
          <Text style={[styles.chevron, { color: theme.textSecondary }]}>
            {expanded ? '▾' : '› tap for food tip'}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  badgeIcon: { fontSize: 16 },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  nutrientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  nutrientIcon: { fontSize: 22 },
  nutrientPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  nutrientName: {
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
  finding: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  expandedContent: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  foodTipBox: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  foodTipIcon: { fontSize: 20, marginTop: 2 },
  foodTipContent: { flex: 1 },
  foodTipLabel: {
    fontSize: fontSize.sm - 1,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  foodTipText: {
    fontSize: fontSize.md,
    lineHeight: 22,
  },
  sourceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  sourceLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  sourceText: {
    fontSize: 11,
    fontStyle: 'italic',
    flex: 1,
    lineHeight: 16,
  },
  tapHint: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  chevron: {
    fontSize: 12,
    fontWeight: '400',
  },
});
