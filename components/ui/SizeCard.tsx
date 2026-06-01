import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { useAppStore } from '../../lib/store';
import { t } from '../../lib/i18n';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';

const SIZE_EMOJIS: Record<string, string> = {
  'poppy seed': '🌰',
  'sesame seed': '🫘',
  'lentil': '🫘',
  'blueberry': '🫐',
  'raspberry': '🫐',
  'grape': '🍇',
  'kumquat': '🍊',
  'fig': '🫒',
  'lime': '🍋',
  'peach': '🍑',
  'lemon': '🍋',
  'avocado': '🥑',
  'banana': '🍌',
  'corn on the cob': '🌽',
  'eggplant': '🍆',
  'squash': '🎃',
  'honeydew melon': '🍈',
  'pumpkin': '🎃',
  'watermelon': '🍉',
};

const NEPALI_TO_ENGLISH: Record<string, string> = {
  'खसखसको दाना': 'poppy seed',
  'सुन्तलाको बीउ': 'sesame seed',
  'मटरको दाना': 'lentil',
  'ब्लुबेरी': 'blueberry',
  'रास्पबेरी': 'raspberry',
  'हरियो जैतुन': 'grape',
  'आलुबखडा': 'kumquat',
  'अञ्जीर': 'fig',
  'कागती': 'lime',
  'आरू': 'peach',
  'एभोकाडो': 'avocado',
  'केरा': 'banana',
  'मकैको भुट्टा': 'corn on the cob',
  'भण्टा': 'eggplant',
  'फर्सी': 'squash',
  'ह्नीड्यु तरबुजा': 'honeydew melon',
  'जाडो तरबुजा': 'squash',
  'कद्दु': 'pumpkin',
  'तरबुजा': 'watermelon',
};

interface SizeCardProps {
  sizeComparison: string;
  weightGrams: string;
  lengthCm: string;
}

export function SizeCard({ sizeComparison, weightGrams, lengthCm }: SizeCardProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const englishName = NEPALI_TO_ENGLISH[sizeComparison] || sizeComparison;
  const emoji = SIZE_EMOJIS[englishName] || SIZE_EMOJIS[sizeComparison] || '🌱';

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          shadowColor: theme.cardShadow,
        },
      ]}
    >
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.comparison, { color: theme.text }]}>
        {t('growth.sizePrefix', language)}
      </Text>
      <Text style={[styles.sizeText, { color: theme.rose }]}>
        {sizeComparison}
      </Text>
      <View style={[styles.measurementPill, { backgroundColor: theme.roseSoft }]}>
        <Text style={[styles.measurement, { color: theme.textSecondary }]}>
          {weightGrams} · {lengthCm}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginHorizontal: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  emoji: {
    fontSize: 72,
    marginBottom: spacing.md,
  },
  comparison: {
    fontSize: fontSize.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  sizeText: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    marginTop: spacing.xs,
    letterSpacing: 0.3,
  },
  measurementPill: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
  },
  measurement: {
    fontSize: fontSize.sm,
  },
});
