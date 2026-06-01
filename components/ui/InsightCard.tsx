import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '../../lib/theme';

interface InsightCardProps {
  icon: string;
  title: string;
  body: string;
  accentColor?: string;
  softColor?: string;
}

export function InsightCard({ icon, title, body, accentColor, softColor }: InsightCardProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const accent = accentColor || theme.accent;
  const soft = softColor || accent + '18';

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
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: soft }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <Text style={[styles.title, { color: accent }]}>{title}</Text>
      </View>
      <Text style={[styles.body, { color: theme.text }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm + 2,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  body: {
    fontSize: fontSize.md + 1,
    lineHeight: 26,
  },
});
