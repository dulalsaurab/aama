import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme } from 'react-native';
import { ResearchStudy } from '../../lib/content';
import { t, Language } from '../../lib/i18n';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';

interface ResearchCardProps {
  studies: ResearchStudy[];
  initialIndex: number;
  language: Language;
}

export function ResearchCard({ studies, initialIndex, language }: ResearchCardProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const [index, setIndex] = useState(initialIndex % studies.length);
  const [expanded, setExpanded] = useState(false);
  const study = studies[index];
  const total = studies.length;

  const prev = () => { setIndex((index - 1 + total) % total); setExpanded(false); };
  const next = () => { setIndex((index + 1) % total); setExpanded(false); };

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
      <View style={styles.navRow}>
        <Pressable onPress={prev} hitSlop={12}>
          <Text style={[styles.arrow, { color: theme.textSecondary }]}>‹</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.label, { color: theme.accent }]}>
            {t('research.label', language)}
          </Text>
          <Text style={[styles.counter, { color: theme.textSecondary }]}>
            {index + 1}/{total}
          </Text>
        </View>
        <Pressable onPress={next} hitSlop={12}>
          <Text style={[styles.arrow, { color: theme.textSecondary }]}>›</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => setExpanded(!expanded)}>
        <View style={styles.header}>
          <View style={[styles.iconBadge, { backgroundColor: theme.lavenderSoft }]}>
            <Text style={styles.icon}>{study.icon}</Text>
          </View>
          <Text style={[styles.nutrient, { color: theme.text }]}>
            {study.nutrient}
          </Text>
          <Text style={[styles.chevron, { color: theme.textSecondary }]}>
            {expanded ? '▾' : '›'}
          </Text>
        </View>

        <Text style={[styles.finding, { color: theme.text }]}>
          {study.finding}
        </Text>

        {expanded && (
          <View style={styles.expandedContent}>
            <View style={[styles.foodTipBox, { backgroundColor: theme.goldSoft }]}>
              <Text style={[styles.foodTipLabel, { color: theme.gold }]}>
                🥗 {t('research.foodTip', language)}
              </Text>
              <Text style={[styles.foodTipText, { color: theme.text }]}>
                {study.foodTip}
              </Text>
            </View>

            <View style={[styles.citationBox, { backgroundColor: theme.background }]}>
              <Text style={[styles.citationLabel, { color: theme.textSecondary }]}>
                📎 {t('research.source', language)}
              </Text>
              <Text style={[styles.citationText, { color: theme.textSecondary }]}>
                {study.citation}
              </Text>
              <Text style={[styles.journalBadge, { color: theme.accent }]}>
                {study.journal} · {study.year}
              </Text>
            </View>
          </View>
        )}

        <Text style={[styles.tapHint, { color: theme.textSecondary }]}>
          {expanded ? t('research.tapCollapse', language) : t('research.tapExpand', language)}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  arrow: { fontSize: 28, fontWeight: '300', paddingHorizontal: 8 },
  headerCenter: { alignItems: 'center' },
  label: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  counter: { fontSize: 11, marginTop: 2 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 18 },
  nutrient: {
    fontSize: fontSize.md,
    fontWeight: '600',
    marginLeft: spacing.sm,
    flex: 1,
  },
  chevron: { fontSize: 18, fontWeight: '600' },
  finding: {
    fontSize: fontSize.sm + 1,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  expandedContent: { marginTop: spacing.md },
  foodTipBox: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  foodTipLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  foodTipText: { fontSize: fontSize.sm, lineHeight: 20 },
  citationBox: { borderRadius: borderRadius.md, padding: spacing.md },
  citationLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  citationText: { fontSize: 12, lineHeight: 18, fontStyle: 'italic' },
  journalBadge: { fontSize: 11, fontWeight: '600', marginTop: spacing.xs },
  tapHint: { fontSize: 11, textAlign: 'center', marginTop: spacing.sm, opacity: 0.6 },
});
