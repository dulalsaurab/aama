import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import Svg, { Circle, Ellipse, Path, Defs, RadialGradient, Stop, G } from 'react-native-svg';
import { colors } from '../../lib/theme';

interface BabyIllustrationProps {
  week: number;
  size?: number;
}

function getStage(week: number): 'embryo' | 'early' | 'mid' | 'late' | 'ready' {
  if (week <= 8) return 'embryo';
  if (week <= 16) return 'early';
  if (week <= 28) return 'mid';
  if (week <= 36) return 'late';
  return 'ready';
}

function EmbryoStage() {
  return (
    <G>
      {/* Tiny curled embryo shape */}
      <Path
        d="M50,58 C50,48 55,40 60,38 C65,36 68,40 66,46 C64,52 58,60 54,62 C50,64 50,62 50,58Z"
        fill="#F5C6C0"
        opacity={0.9}
      />
      {/* Head bump */}
      <Circle cx={62} cy={40} r={6} fill="#F5C6C0" opacity={0.95} />
      {/* Heartbeat hint */}
      <Circle cx={57} cy={50} r={2} fill="#E8A0A0" opacity={0.6} />
      <Circle cx={57} cy={50} r={3.5} fill="none" stroke="#E8A0A0" strokeWidth={0.5} opacity={0.3} />
    </G>
  );
}

function EarlyStage() {
  return (
    <G>
      {/* Baby body - curled, head large relative to body */}
      <Ellipse cx={52} cy={55} rx={12} ry={16} fill="#F5C6C0" opacity={0.9} />
      {/* Head - proportionally large */}
      <Circle cx={55} cy={38} r={11} fill="#F5C6C0" opacity={0.95} />
      {/* Face area */}
      <Circle cx={58} cy={37} r={1.2} fill="#D4A0A0" opacity={0.4} />
      <Circle cx={53} cy={37} r={1.2} fill="#D4A0A0" opacity={0.4} />
      {/* Tiny arm bud */}
      <Path d="M62,48 C66,46 68,48 66,50" stroke="#F0B8B0" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* Tiny leg bud */}
      <Path d="M48,66 C46,70 48,72 50,70" stroke="#F0B8B0" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

function MidStage() {
  return (
    <G>
      {/* Body - more defined, still curled */}
      <Path
        d="M45,62 C42,52 44,42 50,38 C54,35 58,38 58,44 L58,56 C58,64 54,70 48,70 C46,70 45,67 45,62Z"
        fill="#F5C6C0"
        opacity={0.9}
      />
      {/* Head */}
      <Circle cx={54} cy={34} r={12} fill="#F5C6C0" opacity={0.95} />
      {/* Face features */}
      <Ellipse cx={57} cy={33} rx={1} ry={1.5} fill="#D4A0A0" opacity={0.35} />
      <Ellipse cx={51} cy={33} rx={1} ry={1.5} fill="#D4A0A0" opacity={0.35} />
      <Path d="M52,37 C53,38 55,38 56,37" stroke="#D4A0A0" strokeWidth={0.8} fill="none" opacity={0.3} />
      {/* Arm */}
      <Path d="M58,44 C64,42 68,44 66,48 C65,50 62,50 60,48" stroke="#F0B8B0" strokeWidth={3} fill="#F5C6C0" strokeLinecap="round" opacity={0.85} />
      {/* Leg */}
      <Path d="M46,66 C42,72 40,76 44,76 C46,76 48,74 48,70" stroke="#F0B8B0" strokeWidth={3} fill="#F5C6C0" strokeLinecap="round" opacity={0.85} />
      {/* Hand near face */}
      <Circle cx={64} cy={46} r={2.5} fill="#F0B8B0" opacity={0.7} />
    </G>
  );
}

function LateStage() {
  return (
    <G>
      {/* Body - fuller, chunkier */}
      <Path
        d="M42,64 C38,52 40,40 48,34 C52,31 58,34 60,40 L62,54 C62,66 56,74 48,74 C44,74 42,70 42,64Z"
        fill="#F5C6C0"
        opacity={0.9}
      />
      {/* Belly roundness */}
      <Ellipse cx={52} cy={54} rx={11} ry={14} fill="#F5C6C0" opacity={0.85} />
      {/* Head */}
      <Circle cx={54} cy={30} r={13} fill="#F5C6C0" opacity={0.95} />
      {/* Hair wisps */}
      <Path d="M44,24 C46,20 50,18 54,18 C58,18 62,20 64,24" stroke="#D4A0A0" strokeWidth={1} fill="none" opacity={0.3} />
      {/* Face */}
      <Ellipse cx={57} cy={29} rx={1.2} ry={1.8} fill="#D4A0A0" opacity={0.3} />
      <Ellipse cx={51} cy={29} rx={1.2} ry={1.8} fill="#D4A0A0" opacity={0.3} />
      <Path d="M51,33 C52,35 56,35 57,33" stroke="#D4A0A0" strokeWidth={0.8} fill="none" opacity={0.3} />
      {/* Arm - tucked, hand near face */}
      <Path d="M60,40 C66,38 70,42 68,46 C66,50 62,48 60,46" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2} strokeLinecap="round" opacity={0.85} />
      <Circle cx={67} cy={44} r={3} fill="#F0B8B0" opacity={0.6} />
      {/* Leg - folded */}
      <Path d="M44,70 C38,76 36,80 40,82 C44,82 48,78 48,72" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2.5} strokeLinecap="round" opacity={0.85} />
      {/* Foot */}
      <Ellipse cx={40} cy={81} rx={4} ry={2.5} fill="#F0B8B0" opacity={0.6} />
    </G>
  );
}

function ReadyStage() {
  return (
    <G>
      {/* Full baby - head down position */}
      <Path
        d="M40,38 C36,46 36,58 40,68 C44,76 52,80 56,76 C60,72 62,60 62,48 C62,38 58,30 52,28 C46,26 42,30 40,38Z"
        fill="#F5C6C0"
        opacity={0.9}
      />
      {/* Round belly */}
      <Ellipse cx={50} cy={55} rx={12} ry={15} fill="#F5C6C0" opacity={0.85} />
      {/* Head - down, ready */}
      <Circle cx={50} cy={76} r={13} fill="#F5C6C0" opacity={0.95} />
      {/* Hair */}
      <Path d="M39,72 C42,66 48,64 54,64 C58,66 61,70 62,74" stroke="#C89090" strokeWidth={1.2} fill="none" opacity={0.35} />
      <Path d="M41,70 C44,67 50,65 56,67" stroke="#C89090" strokeWidth={0.8} fill="none" opacity={0.25} />
      {/* Peaceful sleeping face */}
      <Path d="M46,78 C47,77 48,77.5 48,78" stroke="#D4A0A0" strokeWidth={0.8} fill="none" opacity={0.4} />
      <Path d="M52,78 C53,77 54,77.5 54,78" stroke="#D4A0A0" strokeWidth={0.8} fill="none" opacity={0.4} />
      <Path d="M48,82 C49,83 51,83 52,82" stroke="#D4A0A0" strokeWidth={0.7} fill="none" opacity={0.3} />
      {/* Arms crossed on chest */}
      <Path d="M42,46 C36,50 36,56 40,56" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      <Path d="M58,46 C64,50 64,56 60,56" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      {/* Legs tucked */}
      <Path d="M44,38 C40,32 42,28 46,30" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      <Path d="M56,38 C60,32 58,28 54,30" fill="#F5C6C0" stroke="#F0B8B0" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
      {/* Little feet at top */}
      <Ellipse cx={45} cy={29} rx={3.5} ry={2} fill="#F0B8B0" opacity={0.5} transform="rotate(-15 45 29)" />
      <Ellipse cx={55} cy={29} rx={3.5} ry={2} fill="#F0B8B0" opacity={0.5} transform="rotate(15 55 29)" />
    </G>
  );
}

export function BabyIllustration({ week, size = 180 }: BabyIllustrationProps) {
  const scheme = useColorScheme() ?? 'light';
  const theme = colors[scheme];
  const stage = getStage(week);

  const wombColor = scheme === 'dark' ? '#3A2830' : '#F5DFE0';
  const wombInner = scheme === 'dark' ? '#4A3040' : '#FBE8EA';
  const glowColor = scheme === 'dark' ? '#E8B4B8' : '#F5C6C0';

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="wombGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={wombInner} stopOpacity={1} />
            <Stop offset="60%" stopColor={wombColor} stopOpacity={0.9} />
            <Stop offset="100%" stopColor={wombColor} stopOpacity={0.3} />
          </RadialGradient>
          <RadialGradient id="innerGlow" cx="50%" cy="50%" rx="40%" ry="40%">
            <Stop offset="0%" stopColor={glowColor} stopOpacity={0.15} />
            <Stop offset="100%" stopColor={glowColor} stopOpacity={0} />
          </RadialGradient>
        </Defs>

        {/* Outer womb shape */}
        <Ellipse cx={50} cy={52} rx={42} ry={44} fill="url(#wombGlow)" />

        {/* Inner glow */}
        <Ellipse cx={50} cy={52} rx={34} ry={36} fill="url(#innerGlow)" />

        {/* Gentle ambient particles */}
        <Circle cx={30} cy={30} r={1} fill={glowColor} opacity={0.2} />
        <Circle cx={72} cy={35} r={0.8} fill={glowColor} opacity={0.15} />
        <Circle cx={25} cy={65} r={1.2} fill={glowColor} opacity={0.15} />
        <Circle cx={75} cy={68} r={0.7} fill={glowColor} opacity={0.2} />
        <Circle cx={35} cy={80} r={0.9} fill={glowColor} opacity={0.1} />
        <Circle cx={65} cy={22} r={1} fill={glowColor} opacity={0.15} />

        {/* Baby at appropriate stage */}
        {stage === 'embryo' && <EmbryoStage />}
        {stage === 'early' && <EarlyStage />}
        {stage === 'mid' && <MidStage />}
        {stage === 'late' && <LateStage />}
        {stage === 'ready' && <ReadyStage />}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
});
