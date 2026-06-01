import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme } from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';
import { useAppStore } from '../../lib/store';
import { t } from '../../lib/i18n';
import { BabyIllustration } from './BabyIllustration';
import { MaternalIllustration } from './MaternalIllustration';

const BULLET_ICONS = ['🫧', '🌱', '💫'];

const DEVELOPING_EMOJIS: Record<string, string> = {
  heart: '💗', brain: '🧠', neural: '🧠', eye: '👁️', ear: '👂',
  lung: '🫁', liver: '🫀', kidney: '🫘', bone: '🦴', finger: '🤚',
  hand: '🤚', toe: '🦶', face: '😊', jaw: '😊', mouth: '👄',
  hair: '💇', skin: '✨', muscle: '💪', placenta: '🌸', implant: '🌸',
  spine: '🧬', spinal: '🧬', nerve: '🧬', blood: '🩸', circulat: '🩸',
  swallow: '💧', suck: '👶', kick: '🦵', move: '🤸', stretch: '🤸',
  breathe: '🌬️', taste: '👅', smell: '👃', dream: '💭', blink: '😌',
  weight: '⚖️', grow: '📈', develop: '🌿', form: '✨', fat: '🧈',
};

function getIconForBullet(text: string): string {
  const lower = text.toLowerCase();
  for (const [keyword, emoji] of Object.entries(DEVELOPING_EMOJIS)) {
    if (lower.includes(keyword)) return emoji;
  }
  return '✨';
}

interface DevelopmentBulletsProps {
  bullets: string[];
  weeklySummary: string;
  maternalChanges: string;
  week: number;
}

export function DevelopmentBullets({ bullets, weeklySummary, maternalChanges, week }: DevelopmentBulletsProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language } = useAppStore();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggle = (key: string) => setExpandedSection(expandedSection === key ? null : key);

  return (
    <View style={styles.wrapper}>
      {/* What's Developing */}
      <Pressable onPress={() => toggle('developing')}>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
          <View style={styles.cardTop}>
            <View style={[styles.iconCircle, { backgroundColor: theme.lavenderSoft }]}>
              <Text style={styles.sectionEmoji}>🌿</Text>
            </View>
            <View style={styles.cardTitleArea}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>
                {t('growth.developing', language)}
              </Text>
              <Text style={[styles.sectionHint, { color: theme.textSecondary }]}>
                {bullets.length} {t('growth.milestones', language)}
              </Text>
            </View>
            <Text style={[styles.chevron, { color: theme.accent }]}>
              {expandedSection === 'developing' ? '���' : '›'}
            </Text>
          </View>

          {expandedSection === 'developing' && (
            <View style={styles.bulletsContainer}>
              <View style={styles.illustrationWrap}>
                <BabyIllustration week={week} size={160} />
              </View>
              {bullets.map((bullet, index) => (
                <View key={index} style={[styles.bulletCard, { backgroundColor: index % 2 === 0 ? theme.lavenderSoft : theme.goldSoft }]}>
                  <View style={styles.bulletIconWrap}>
                    <Text style={styles.bulletIcon}>{getIconForBullet(bullet)}</Text>
                  </View>
                  <Text style={[styles.bulletText, { color: theme.text }]}>{bullet}</Text>
                </View>
              ))}
            </View>
          )}

          {expandedSection !== 'developing' && (
            <View style={styles.previewRow}>
              {bullets.slice(0, 3).map((bullet, i) => (
                <View key={i} style={[styles.previewPill, { backgroundColor: theme.lavenderSoft }]}>
                  <Text style={styles.previewEmoji}>{getIconForBullet(bullet)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </Pressable>

      {/* This Week */}
      <Pressable onPress={() => toggle('thisWeek')}>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
          <View style={styles.cardTop}>
            <View style={[styles.iconCircle, { backgroundColor: theme.goldSoft }]}>
              <Text style={styles.sectionEmoji}>🌤️</Text>
            </View>
            <View style={styles.cardTitleArea}>
              <Text style={[styles.sectionTitle, { color: theme.gold }]}>
                {t('growth.thisWeek', language)}
              </Text>
            </View>
            <Text style={[styles.chevron, { color: theme.gold }]}>
              {expandedSection === 'thisWeek' ? '▾' : '›'}
            </Text>
          </View>

          {expandedSection === 'thisWeek' ? (
            <View style={[styles.summaryBox, { backgroundColor: theme.goldSoft }]}>
              <Text style={[styles.summaryQuote, { color: theme.text }]}>
                {weeklySummary}
              </Text>
            </View>
          ) : (
            <Text style={[styles.previewText, { color: theme.textSecondary }]} numberOfLines={2}>
              {weeklySummary}
            </Text>
          )}
        </View>
      </Pressable>

      {/* Your Body */}
      <Pressable onPress={() => toggle('yourBody')}>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.cardShadow }]}>
          <View style={styles.cardTop}>
            <View style={[styles.iconCircle, { backgroundColor: theme.roseSoft }]}>
              <Text style={styles.sectionEmoji}>🤍</Text>
            </View>
            <View style={styles.cardTitleArea}>
              <Text style={[styles.sectionTitle, { color: theme.rose }]}>
                {t('growth.yourBody', language)}
              </Text>
            </View>
            <Text style={[styles.chevron, { color: theme.rose }]}>
              {expandedSection === 'yourBody' ? '▾' : '›'}
            </Text>
          </View>

          {expandedSection === 'yourBody' ? (
            <View>
              <View style={styles.illustrationWrap}>
                <MaternalIllustration week={week} size={140} />
              </View>
              <View style={[styles.summaryBox, { backgroundColor: theme.roseSoft }]}>
                <Text style={[styles.summaryQuote, { color: theme.text }]}>
                  {maternalChanges}
                </Text>
              </View>
            </View>
          ) : (
            <Text style={[styles.previewText, { color: theme.textSecondary }]} numberOfLines={2}>
              {maternalChanges}
            </Text>
          )}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: spacing.md },

  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm + 2,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionEmoji: { fontSize: 22 },
  cardTitleArea: { flex: 1, marginLeft: spacing.sm },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  sectionHint: { fontSize: 11, marginTop: 2 },
  chevron: { fontSize: 20, fontWeight: '300' },

  // Collapsed preview
  previewRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    justifyContent: 'center',
  },
  previewPill: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewEmoji: { fontSize: 20 },
  previewText: {
    fontSize: fontSize.sm,
    lineHeight: 20,
    marginTop: spacing.sm,
  },

  illustrationWrap: {
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },

  // Expanded bullets
  bulletsContainer: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  bulletCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  bulletIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  bulletIcon: { fontSize: 18 },
  bulletText: {
    fontSize: fontSize.md,
    lineHeight: 24,
    flex: 1,
    paddingTop: 6,
  },

  // Expanded summary
  summaryBox: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
  },
  summaryQuote: {
    fontSize: fontSize.md + 1,
    lineHeight: 28,
    fontStyle: 'italic',
    letterSpacing: 0.2,
  },
});
