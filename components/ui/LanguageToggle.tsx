import React from 'react';
import { View, Text, Pressable, StyleSheet, useColorScheme } from 'react-native';
import { useAppStore } from '../../lib/store';
import { colors, borderRadius } from '../../lib/theme';

export function LanguageToggle() {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const { language, setLanguage } = useAppStore();

  return (
    <View style={[styles.container, { backgroundColor: theme.progressTrack }]}>
      <Pressable
        onPress={() => setLanguage('en')}
        style={[
          styles.option,
          language === 'en' && { backgroundColor: theme.card },
        ]}
      >
        <Text
          style={[
            styles.label,
            { color: language === 'en' ? theme.text : theme.textSecondary },
            language === 'en' && styles.activeLabel,
          ]}
        >
          EN
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setLanguage('ne')}
        style={[
          styles.option,
          language === 'ne' && { backgroundColor: theme.card },
        ]}
      >
        <Text
          style={[
            styles.label,
            { color: language === 'ne' ? theme.text : theme.textSecondary },
            language === 'ne' && styles.activeLabel,
          ]}
        >
          ने
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: borderRadius.full,
    padding: 2,
    marginLeft: 16,
  },
  option: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  activeLabel: {
    fontWeight: '700',
  },
});
