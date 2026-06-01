import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable, useColorScheme } from 'react-native';
import { useAppStore } from '../../lib/store';
import { getFoodForTrimester, getYogaForTrimester, FoodItem, YogaPose } from '../../lib/content';
import { t } from '../../lib/i18n';
import { getTrimester } from '../../lib/date';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';
import { YogaPoseIllustration } from '../../components/ui/YogaPoseIllustration';

type Lang = 'en' | 'ne';

function FoodCard({ item, theme, language }: { item: FoodItem; theme: any; language: Lang }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Pressable onPress={() => setExpanded(!expanded)}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardEmoji}>{item.emoji || '🍽️'}</Text>
          <View style={styles.cardHeaderText}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>{item.name}</Text>
            {item.nutrients && (
              <View style={styles.nutrientRow}>
                {item.nutrients.map((n) => (
                  <View key={n} style={[styles.nutrientPill, { backgroundColor: theme.goldSoft }]}>
                    <Text style={[styles.nutrientText, { color: theme.gold }]}>{n}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
          <Text style={[styles.chevron, { color: theme.textSecondary }]}>{expanded ? '▾' : '›'}</Text>
        </View>
        <Text style={[styles.cardBody, { color: theme.textSecondary }]}>{item.benefit}</Text>
        {expanded && (
          <View style={[styles.recipeBox, { backgroundColor: theme.roseSoft }]}>
            <Text style={[styles.recipeLabel, { color: theme.rose }]}>🥄 {t('nourish.recipe', language)}</Text>
            <Text style={[styles.recipeText, { color: theme.text }]}>{item.recipe}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

function YogaCard({ pose, theme, language }: { pose: YogaPose; theme: any; language: Lang }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Pressable onPress={() => setExpanded(!expanded)}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardEmoji}>{pose.emoji || '🧘'}</Text>
          <View style={styles.cardHeaderText}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>{pose.name}</Text>
            {pose.duration && (
              <Text style={[styles.duration, { color: theme.accent }]}>{pose.duration}</Text>
            )}
          </View>
          <Text style={[styles.chevron, { color: theme.textSecondary }]}>{expanded ? '▾' : '›'}</Text>
        </View>
        <YogaPoseIllustration poseName={pose.englishName} size={120} />
        {pose.visual && (
          <Text style={[styles.visualHint, { color: theme.textSecondary }]}>{pose.visual}</Text>
        )}
        <Text style={[styles.cardBody, { color: theme.textSecondary }]}>{pose.benefit}</Text>
        {expanded && (
          <View style={[styles.safetyBox, { backgroundColor: theme.goldSoft }]}>
            <Text style={[styles.safetyLabel, { color: theme.gold }]}>⚠️ {t('nourish.safety', language)}</Text>
            <Text style={[styles.safetyText, { color: theme.text }]}>{pose.safety}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

export default function NourishScreen() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { currentWeek, language: lang } = useAppStore();
  const trimester = getTrimester(currentWeek);
  const [activeTab, setActiveTab] = useState<'food' | 'yoga'>('food');
  const foods = getFoodForTrimester(currentWeek, lang);
  const poses = getYogaForTrimester(currentWeek, lang);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: theme.text }]}>
        {t('nourish.title', lang)}
      </Text>
      <Text style={[styles.subheading, { color: theme.textSecondary }]}>
        {t(`nourish.trimester${trimester}`, lang)}
      </Text>

      <View style={[styles.tabBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Pressable
          style={[styles.tab, activeTab === 'food' && { backgroundColor: theme.accent }]}
          onPress={() => setActiveTab('food')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'food' ? '#fff' : theme.textSecondary }]}>
            🥗 {t('nourish.food', lang)}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'yoga' && { backgroundColor: theme.accent }]}
          onPress={() => setActiveTab('yoga')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'yoga' ? '#fff' : theme.textSecondary }]}>
            🧘 {t('nourish.yoga', lang)}
          </Text>
        </Pressable>
      </View>

      {activeTab === 'food' && (
        <View>
          <Text style={[styles.sectionIntro, { color: theme.textSecondary }]}>
            {t('nourish.foodIntro', lang)}
          </Text>
          {foods.map((item, i) => (
            <FoodCard key={i} item={item} theme={theme} language={lang} />
          ))}
        </View>
      )}

      {activeTab === 'yoga' && (
        <View>
          <Text style={[styles.sectionIntro, { color: theme.textSecondary }]}>
            {t('nourish.yogaIntro', lang)}
          </Text>
          {poses.map((pose, i) => (
            <YogaCard key={i} pose={pose} theme={theme} language={lang} />
          ))}
          <View style={[styles.disclaimer, { backgroundColor: theme.roseSoft }]}>
            <Text style={[styles.disclaimerText, { color: theme.textSecondary }]}>
              {t('nourish.yogaDisclaimer', lang)}
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: spacing.lg, paddingBottom: spacing.xxl + 20 },
  heading: { fontSize: 30, fontWeight: '300', textAlign: 'center', letterSpacing: 0.5, marginBottom: spacing.xs },
  subheading: { fontSize: fontSize.sm, textAlign: 'center', fontStyle: 'italic', marginBottom: spacing.md },
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    padding: 3,
    marginBottom: spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    alignItems: 'center',
  },
  tabText: { fontSize: fontSize.sm, fontWeight: '600' },
  sectionIntro: { fontSize: fontSize.sm, textAlign: 'center', marginBottom: spacing.md, paddingHorizontal: spacing.lg, fontStyle: 'italic' },
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md + 2,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  cardEmoji: { fontSize: 32, marginRight: spacing.sm },
  cardHeaderText: { flex: 1 },
  cardTitle: { fontSize: fontSize.md, fontWeight: '600' },
  chevron: { fontSize: 18, fontWeight: '600' },
  nutrientRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 4 },
  nutrientPill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  nutrientText: { fontSize: 10, fontWeight: '600' },
  duration: { fontSize: fontSize.sm - 1, fontWeight: '500', marginTop: 2 },
  cardBody: { fontSize: fontSize.sm, lineHeight: 20 },
  visualHint: { fontSize: fontSize.sm - 1, textAlign: 'center', fontStyle: 'italic', marginBottom: spacing.xs, lineHeight: 18 },
  recipeBox: { borderRadius: borderRadius.md, padding: spacing.md, marginTop: spacing.sm },
  recipeLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.xs },
  recipeText: { fontSize: fontSize.sm, lineHeight: 20 },
  safetyBox: { borderRadius: borderRadius.md, padding: spacing.md, marginTop: spacing.sm },
  safetyLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.xs },
  safetyText: { fontSize: fontSize.sm, lineHeight: 20 },
  disclaimer: { borderRadius: borderRadius.md, padding: spacing.md, marginHorizontal: spacing.md, marginTop: spacing.sm },
  disclaimerText: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
