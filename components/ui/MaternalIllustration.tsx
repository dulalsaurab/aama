import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Circle, Ellipse, Path, Defs, LinearGradient, RadialGradient, Stop, G, Rect } from 'react-native-svg';
import { colors } from '../../lib/theme';

interface MaternalIllustrationProps {
  week: number;
  size?: number;
}

function getBellySize(week: number): { rx: number; ry: number; cx: number } {
  if (week <= 8) return { rx: 6, ry: 7, cx: 50 };
  if (week <= 12) return { rx: 7, ry: 8, cx: 51 };
  if (week <= 16) return { rx: 9, ry: 10, cx: 52 };
  if (week <= 20) return { rx: 11, ry: 12, cx: 53 };
  if (week <= 24) return { rx: 13, ry: 14, cx: 54 };
  if (week <= 28) return { rx: 14, ry: 15, cx: 55 };
  if (week <= 32) return { rx: 16, ry: 16, cx: 55 };
  if (week <= 36) return { rx: 17, ry: 17, cx: 56 };
  return { rx: 18, ry: 18, cx: 56 };
}

export function MaternalIllustration({ week, size = 160 }: MaternalIllustrationProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const belly = getBellySize(week);

  const skinTone = '#F5D0C0';
  const skinShadow = '#E8B8A8';
  const dressColor = scheme === 'dark' ? '#C8B8D8' : '#D8C8E8';
  const dressShadow = scheme === 'dark' ? '#A898B8' : '#C0B0D4';
  const hairColor = '#6B4E3D';
  const bgSoft = scheme === 'dark' ? '#2E283A' : '#EDE4F5';

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="bodyGlow" cx="50%" cy="45%" rx="45%" ry="50%">
            <Stop offset="0%" stopColor={bgSoft} stopOpacity={0.8} />
            <Stop offset="100%" stopColor={bgSoft} stopOpacity={0} />
          </RadialGradient>
          <LinearGradient id="dressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={dressColor} />
            <Stop offset="100%" stopColor={dressShadow} />
          </LinearGradient>
        </Defs>

        {/* Background glow */}
        <Ellipse cx={50} cy={50} rx={45} ry={48} fill="url(#bodyGlow)" />

        {/* Floating hearts / particles */}
        <Path d="M22,28 C22,26 24,24 25,26 C26,24 28,26 28,28 C28,30 25,33 25,33 C25,33 22,30 22,28Z" fill={theme.rose} opacity={0.2} />
        <Path d="M76,36 C76,35 77,34 77.5,35 C78,34 79,35 79,36 C79,37 77.5,38.5 77.5,38.5 C77.5,38.5 76,37 76,36Z" fill={theme.rose} opacity={0.15} />
        <Circle cx={18} cy={55} r={1} fill={theme.lavender} opacity={0.2} />
        <Circle cx={82} cy={50} r={0.8} fill={theme.lavender} opacity={0.15} />

        {/* Hair - flowing */}
        <Path
          d="M40,18 C42,10 50,8 54,10 C58,12 60,16 60,20 C62,16 64,20 62,26 L60,30 C60,30 58,22 54,20 C50,18 44,20 42,26 L40,30 C40,30 38,24 40,18Z"
          fill={hairColor}
          opacity={0.85}
        />
        {/* Hair back */}
        <Path d="M38,24 C36,30 36,40 38,44" stroke={hairColor} strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
        <Path d="M62,24 C64,28 65,34 64,40" stroke={hairColor} strokeWidth={2.5} fill="none" opacity={0.3} strokeLinecap="round" />

        {/* Head */}
        <Ellipse cx={50} cy={22} rx={10} ry={11} fill={skinTone} />

        {/* Face - peaceful, eyes closed */}
        <Path d="M45,21 C46,20 47,20 48,21" stroke={skinShadow} strokeWidth={0.8} fill="none" opacity={0.5} />
        <Path d="M52,21 C53,20 54,20 55,21" stroke={skinShadow} strokeWidth={0.8} fill="none" opacity={0.5} />
        {/* Gentle smile */}
        <Path d="M47,26 C48,27.5 52,27.5 53,26" stroke={skinShadow} strokeWidth={0.7} fill="none" opacity={0.4} />
        {/* Blush */}
        <Ellipse cx={44} cy={24} rx={2.5} ry={1.5} fill="#F0A0A0" opacity={0.15} />
        <Ellipse cx={56} cy={24} rx={2.5} ry={1.5} fill="#F0A0A0" opacity={0.15} />

        {/* Neck */}
        <Rect x={47} y={32} width={6} height={5} rx={3} fill={skinTone} />

        {/* Dress / body */}
        <Path
          d={`M38,36 C36,38 34,44 34,52 C34,64 36,78 38,86 L62,86 C64,78 66,64 66,52 C66,44 64,38 62,36 Z`}
          fill="url(#dressGrad)"
        />

        {/* Belly bump - grows with week */}
        <Ellipse
          cx={belly.cx}
          cy={60}
          rx={belly.rx}
          ry={belly.ry}
          fill={dressColor}
          opacity={0.9}
        />
        {/* Belly highlight */}
        <Ellipse
          cx={belly.cx - 2}
          cy={58}
          rx={belly.rx * 0.6}
          ry={belly.ry * 0.5}
          fill="white"
          opacity={0.1}
        />

        {/* Hand on belly */}
        <Path
          d={`M${belly.cx + belly.rx - 4},${58} C${belly.cx + belly.rx},${56} ${belly.cx + belly.rx + 3},${58} ${belly.cx + belly.rx + 1},${62}`}
          stroke={skinTone}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Circle cx={belly.cx + belly.rx + 1} cy={62} r={2.5} fill={skinTone} opacity={0.8} />

        {/* Other arm relaxed */}
        <Path
          d="M38,40 C32,44 30,52 32,56"
          stroke={skinTone}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />

        {/* Dress neckline detail */}
        <Path d="M42,36 C46,38 54,38 58,36" stroke={dressShadow} strokeWidth={0.8} fill="none" opacity={0.4} />

        {/* Small flower on dress */}
        <Circle cx={44} cy={44} r={1.5} fill={theme.rose} opacity={0.3} />
        <Circle cx={44} cy={44} r={0.6} fill={theme.gold} opacity={0.4} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
});
