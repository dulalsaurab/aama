import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, useColorScheme } from 'react-native';
import Svg, { Circle, Ellipse, Path, Line, G, Rect, Defs, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../../lib/theme';

const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);

interface YogaPoseIllustrationProps {
  poseName: string;
  size?: number;
}

const SKIN = '#F5D0C0';
const SKIN_SHADOW = '#E8B8A8';
const MAT = '#C8B8E0';
const GUIDE = '#A898C0';
const PROP_COLOR = '#D8D0E0';
const PILLOW = '#E0D4F0';

function useLoop(duration = 3000) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: duration / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
        Animated.timing(anim, { toValue: 0, duration: duration / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [anim, duration]);
  return anim;
}

function Figure({ children, size, bgColor }: { children: React.ReactNode; size: number; bgColor: string }) {
  return (
    <View style={{ width: size, height: size, alignSelf: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="poseBg" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={bgColor} stopOpacity={0.4} />
            <Stop offset="100%" stopColor={bgColor} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx={50} cy={52} rx={44} ry={44} fill="url(#poseBg)" />
        {children}
      </Svg>
    </View>
  );
}

function Head({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  return (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill={SKIN} />
      <Path d={`M${cx - 3},${cy - 1} C${cx - 2},${cy - 2} ${cx - 1},${cy - 2} ${cx},${cy - 1}`} stroke={SKIN_SHADOW} strokeWidth={0.6} fill="none" opacity={0.4} />
      <Path d={`M${cx + 1},${cy - 1} C${cx + 2},${cy - 2} ${cx + 3},${cy - 2} ${cx + 4},${cy - 1}`} stroke={SKIN_SHADOW} strokeWidth={0.6} fill="none" opacity={0.4} />
      <Path d={`M${cx - 1},${cy + 2} C${cx},${cy + 3} ${cx + 2},${cy + 3} ${cx + 3},${cy + 2}`} stroke={SKIN_SHADOW} strokeWidth={0.5} fill="none" opacity={0.3} />
    </G>
  );
}

// ─── T1 POSES ──────────────────────────────────────────────

function CatCowAnimated() {
  const t = useLoop(3500);
  const headY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });
  const bellyY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });

  return (
    <G>
      {/* Cow pose (base) — head and belly move up for cat */}
      <AnimatedG translateY={headY}>
        <Head cx={28} cy={38} r={5.5} />
      </AnimatedG>
      <Path d="M33,40 C40,48 55,48 65,42" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <AnimatedG translateY={bellyY}>
        <Ellipse cx={50} cy={50} rx={8} ry={5} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Line x1={35} y1={42} x2={30} y2={60} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={60} y1={44} x2={65} y2={60} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={38} y1={46} x2={32} y2={62} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={62} y1={44} x2={68} y2={60} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Rect x={20} y={62} width={60} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function SeatedSideStretchAnimated() {
  const t = useLoop(4000);
  const tiltX = t.interpolate({ inputRange: [0, 1], outputRange: [0, 10] });
  const tiltY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -4] });
  const armX = t.interpolate({ inputRange: [0, 1], outputRange: [0, 14] });
  const armY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });

  return (
    <G>
      {/* Upper body tilts to the right */}
      <AnimatedG translateX={tiltX} translateY={tiltY}>
        <Head cx={50} cy={24} r={5.5} />
      </AnimatedG>
      <Path d="M50,60 C50,50 50,38 50,28" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={52} cy={48} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      {/* Left arm reaches over head */}
      <AnimatedG translateX={armX} translateY={armY}>
        <Path d="M48,34 C48,30 50,26 52,22" stroke={SKIN} strokeWidth={3} fill="none" strokeLinecap="round" />
      </AnimatedG>
      <Path d="M55,42 C62,48 66,55 68,60" stroke={SKIN} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M46,60 C40,64 36,68 34,66" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,60 C58,64 62,66 60,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Rect x={25} y={68} width={50} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function LegsUpWallAnimated() {
  const t = useLoop(3000);
  const footWiggle = t.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });

  return (
    <G>
      <Rect x={72} y={10} width={3} height={70} rx={1} fill={PROP_COLOR} opacity={0.4} />
      <Head cx={40} cy={65} r={5.5} />
      <Path d="M45,65 L70,65" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={58} cy={62} rx={6} ry={5} fill={SKIN} opacity={0.6} />
      <Line x1={70} y1={65} x2={72} y2={30} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={68} y1={65} x2={70} y2={30} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      {/* Feet wiggle gently */}
      <AnimatedG translateX={footWiggle}>
        <Ellipse cx={71} cy={28} rx={3} ry={2} fill={SKIN} opacity={0.5} />
        <Ellipse cx={69} cy={28} rx={3} ry={2} fill={SKIN} opacity={0.5} />
      </AnimatedG>
      <Path d="M48,65 C46,72 42,74 38,72" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M55,65 C54,72 52,74 48,72" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={25} y={68} width={50} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function NeckRollsAnimated() {
  const t = useLoop(3000);
  const headX = t.interpolate({ inputRange: [0, 1], outputRange: [-4, 4] });
  const headY = t.interpolate({ inputRange: [0, 1], outputRange: [-2, 2] });

  return (
    <G>
      <AnimatedG translateX={headX} translateY={headY}>
        <Head cx={50} cy={28} r={6} />
      </AnimatedG>
      <Path d="M40,26 C38,20 44,16 50,16 C56,16 62,20 60,26" stroke={GUIDE} strokeWidth={1} fill="none" opacity={0.3} strokeDasharray="3,2" />
      <Path d="M50,34 L50,58" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={52} cy={48} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      <Path d="M46,58 C42,62 38,66 36,64" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,58 C58,62 62,64 60,66" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M48,44 C42,50 38,56 38,62" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,44 C58,50 62,56 62,62" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={28} y={68} width={44} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function ChildsPoseAnimated() {
  const t = useLoop(4000);
  const breatheY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });
  const armX = t.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });

  return (
    <G>
      <AnimatedG translateY={breatheY}>
        <Head cx={30} cy={55} r={5.5} />
        <Path d="M35,55 C45,52 55,55 60,62" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={48} cy={58} rx={6} ry={5} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <AnimatedG translateX={armX}>
        <Line x1={30} y1={52} x2={18} y2={50} stroke={SKIN} strokeWidth={2.5} strokeLinecap="round" />
        <Line x1={30} y1={58} x2={18} y2={56} stroke={SKIN} strokeWidth={2.5} strokeLinecap="round" />
      </AnimatedG>
      <Path d="M60,62 C64,66 66,68 62,70" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Rect x={12} y={72} width={60} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

// ─── T2 POSES ──────────────────────────────────────────────

function ButterflyAnimated() {
  const t = useLoop(2500);
  const kneeY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });

  return (
    <G>
      <Head cx={50} cy={26} r={5.5} />
      <Path d="M50,32 L50,55" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={52} cy={46} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      {/* Left knee flaps up */}
      <AnimatedG translateY={kneeY}>
        <Path d="M48,55 C40,52 32,58 34,65" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </AnimatedG>
      {/* Right knee flaps up */}
      <AnimatedG translateY={kneeY}>
        <Path d="M52,55 C60,52 68,58 66,65" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </AnimatedG>
      <Ellipse cx={50} cy={66} rx={5} ry={3} fill={SKIN} opacity={0.7} />
      <Path d="M48,42 C42,50 40,60 46,66" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,42 C58,50 60,60 54,66" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={25} y={70} width={50} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function WarriorIIAnimated() {
  const t = useLoop(3500);
  const armBreath = t.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });
  const legPulse = t.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });

  return (
    <G>
      <AnimatedG translateY={legPulse}>
        <Head cx={50} cy={24} r={5.5} />
        <Path d="M50,30 L50,50" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={52} cy={42} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      {/* Arms gently breathe */}
      <AnimatedG translateY={armBreath}>
        <Line x1={50} y1={36} x2={22} y2={36} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
        <Line x1={50} y1={36} x2={78} y2={36} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
      </AnimatedG>
      <Path d="M48,50 C42,58 36,64 32,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Line x1={52} y1={50} x2={68} y2={68} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Rect x={22} y={70} width={56} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function SupportedSquatAnimated() {
  const t = useLoop(3500);
  const squatY = t.interpolate({ inputRange: [0, 1], outputRange: [0, 6] });

  return (
    <G>
      <AnimatedG translateY={squatY}>
        <Head cx={50} cy={28} r={5.5} />
        <Path d="M50,34 L50,50" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={52} cy={44} rx={6} ry={7} fill={SKIN} opacity={0.6} />
        <Path d="M52,38 C60,36 66,34 68,32" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      </AnimatedG>
      <Path d="M48,50 C42,56 38,64 36,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M52,50 C58,56 62,64 64,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Rect x={72} y={30} width={3} height={40} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <Rect x={68} y={30} width={10} height={3} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <Rect x={28} y={70} width={44} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function PelvicTiltsAnimated() {
  const t = useLoop(3000);
  const tiltY = t.interpolate({ inputRange: [0, 1], outputRange: [0, 4] });

  return (
    <G>
      <Head cx={30} cy={38} r={5.5} />
      <Path d="M35,40 C42,42 55,42 62,40" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <AnimatedG translateY={tiltY}>
        <Ellipse cx={48} cy={46} rx={7} ry={5} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Line x1={36} y1={42} x2={32} y2={58} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={60} y1={42} x2={64} y2={58} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={38} y1={44} x2={34} y2={60} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={58} y1={42} x2={62} y2={58} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      {/* Animated arrow showing tilt direction */}
      <AnimatedG translateY={tiltY}>
        <Path d="M50,40 L50,36" stroke={GUIDE} strokeWidth={1.2} fill="none" opacity={0.5} />
        <Path d="M48,37 L50,36 L52,37" stroke={GUIDE} strokeWidth={1} fill="none" opacity={0.5} />
      </AnimatedG>
      <Rect x={24} y={62} width={52} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function StandingPigeonAnimated() {
  const t = useLoop(3500);
  const breathe = t.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });
  const legBob = t.interpolate({ inputRange: [0, 1], outputRange: [0, -1.5] });

  return (
    <G>
      <AnimatedG translateY={breathe}>
        <Head cx={45} cy={22} r={5.5} />
        <Path d="M45,28 L45,48" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={47} cy={40} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Line x1={44} y1={48} x2={44} y2={72} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <AnimatedG translateY={legBob}>
        <Path d="M46,48 C52,50 56,48 58,52" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </AnimatedG>
      <Rect x={26} y={30} width={3} height={42} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <Rect x={22} y={30} width={10} height={3} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <Path d="M44,34 C38,34 32,32 28,32" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={32} y={74} width={30} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function SideLyingAnimated() {
  const t = useLoop(4000);
  const breathe = t.interpolate({ inputRange: [0, 1], outputRange: [0, -1.5] });

  return (
    <G>
      <Head cx={28} cy={52} r={5.5} />
      <Path d="M33,52 L65,52" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <AnimatedG translateY={breathe}>
        <Ellipse cx={50} cy={48} rx={7} ry={5} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Path d="M60,52 C62,46 66,42 70,44" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M65,55 C68,60 72,64 74,62" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Ellipse cx={68} cy={48} rx={4} ry={6} fill={PILLOW} opacity={0.5} />
      <Path d="M40,50 C38,44 34,42 32,44" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={20} y={60} width={58} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

// ─── T3 POSES ──────────────────────────────────────────────

function BirthBallAnimated() {
  const t = useLoop(3000);
  const swayX = t.interpolate({ inputRange: [0, 1], outputRange: [-3, 3] });

  return (
    <G>
      <AnimatedG translateX={swayX}>
        <Head cx={50} cy={22} r={5.5} />
        <Path d="M50,28 L50,44" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={52} cy={38} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Circle cx={50} cy={56} r={14} fill={PILLOW} opacity={0.4} />
      <Circle cx={50} cy={56} r={14} fill="none" stroke={MAT} strokeWidth={1.5} opacity={0.6} />
      <Path d="M46,44 C40,52 36,60 34,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,44 C60,52 64,60 66,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M38,54 C36,48 42,44 48,46" stroke={GUIDE} strokeWidth={1} fill="none" opacity={0.4} strokeDasharray="2,2" />
      <Path d="M62,54 C64,48 58,44 52,46" stroke={GUIDE} strokeWidth={1} fill="none" opacity={0.4} strokeDasharray="2,2" />
      <Path d="M48,36 C44,42 40,48 38,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,36 C56,42 60,48 62,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={26} y={72} width={48} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function DeepSquatAnimated() {
  const t = useLoop(3500);
  const squatY = t.interpolate({ inputRange: [0, 1], outputRange: [0, 6] });

  return (
    <G>
      <Rect x={18} y={16} width={3} height={58} rx={1} fill={PROP_COLOR} opacity={0.4} />
      <AnimatedG translateY={squatY}>
        <Head cx={50} cy={30} r={5.5} />
        <Path d="M50,36 L50,52" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={52} cy={46} rx={7} ry={7} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <Path d="M48,52 C40,56 34,62 32,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M52,52 C60,56 66,62 68,68" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M48,38 C38,34 28,28 20,26" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={25} y={72} width={50} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function LaborBreathingAnimated() {
  const t = useLoop(4000);
  const bellyRY = t.interpolate({ inputRange: [0, 1], outputRange: [8, 10] });
  const breathO1 = t.interpolate({ inputRange: [0, 0.3, 0.7, 1], outputRange: [0, 0.5, 0.5, 0] });
  const breathO2 = t.interpolate({ inputRange: [0, 0.2, 0.5, 0.8, 1], outputRange: [0, 0, 0.4, 0.4, 0] });
  const breathO3 = t.interpolate({ inputRange: [0, 0.4, 0.6, 1], outputRange: [0, 0, 0.3, 0] });
  const breathY1 = t.interpolate({ inputRange: [0, 1], outputRange: [20, 14] });
  const breathY2 = t.interpolate({ inputRange: [0, 1], outputRange: [18, 10] });
  const breathY3 = t.interpolate({ inputRange: [0, 1], outputRange: [16, 6] });

  return (
    <G>
      <Head cx={50} cy={28} r={6} />
      <Path d="M50,34 L50,56" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <AnimatedEllipse cx={52} cy={48} rx={7} ry={bellyRY} fill={SKIN} opacity={0.6} />
      <Path d="M46,56 C40,60 36,64 35,62" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,56 C60,60 64,62 62,64" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M48,42 C44,46 44,52 48,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,42 C56,46 56,52 54,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* Breath particles floating up */}
      <AnimatedCircle cx={49} cy={breathY1} r={1.5} fill={GUIDE} opacity={breathO1} />
      <AnimatedCircle cx={52} cy={breathY2} r={1.2} fill={GUIDE} opacity={breathO2} />
      <AnimatedCircle cx={48} cy={breathY3} r={1} fill={GUIDE} opacity={breathO3} />
      <Rect x={28} y={68} width={44} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function KegelsAnimated() {
  const t = useLoop(2000);
  const pulseR = t.interpolate({ inputRange: [0, 1], outputRange: [3, 7] });
  const pulseO = t.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0.1] });

  return (
    <G>
      <Head cx={50} cy={26} r={5.5} />
      <Path d="M50,32 L50,54" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={52} cy={46} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      <Rect x={34} y={56} width={32} height={3} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <Rect x={36} y={56} width={3} height={16} rx={1} fill={PROP_COLOR} opacity={0.4} />
      <Rect x={62} y={56} width={3} height={16} rx={1} fill={PROP_COLOR} opacity={0.4} />
      <Path d="M46,54 C44,58 42,64 40,70" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,54 C56,58 58,64 60,70" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M48,38 C44,44 42,52 42,58" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,38 C56,44 58,52 58,58" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* Pulsing focus ring */}
      <AnimatedCircle cx={50} cy={56} r={pulseR} fill="none" stroke={GUIDE} strokeWidth={1.2} opacity={pulseO} />
      <Rect x={30} y={74} width={40} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function WallPushUpsAnimated() {
  const t = useLoop(2500);
  const pushX = t.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });

  return (
    <G>
      <Rect x={22} y={10} width={3} height={65} rx={1} fill={PROP_COLOR} opacity={0.5} />
      <AnimatedG translateX={pushX}>
        <Head cx={44} cy={28} r={5.5} />
        <Path d="M44,34 C46,42 48,50 50,58" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Ellipse cx={48} cy={48} rx={6} ry={7} fill={SKIN} opacity={0.6} />
        <Line x1={42} y1={36} x2={25} y2={34} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
        <Line x1={44} y1={40} x2={25} y2={40} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
      </AnimatedG>
      <Line x1={50} y1={58} x2={54} y2={74} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={50} y1={58} x2={60} y2={72} stroke={SKIN} strokeWidth={3.5} strokeLinecap="round" />
      <Rect x={38} y={76} width={30} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function RecliningButterflyAnimated() {
  const t = useLoop(3000);
  const kneeOpen = t.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });
  const breathe = t.interpolate({ inputRange: [0, 1], outputRange: [0, -1] });

  return (
    <G>
      <Head cx={24} cy={46} r={5.5} />
      <Ellipse cx={30} cy={50} rx={8} ry={6} fill={PILLOW} opacity={0.4} />
      <Path d="M29,46 L55,50" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <AnimatedG translateY={breathe}>
        <Ellipse cx={44} cy={46} rx={7} ry={6} fill={SKIN} opacity={0.6} />
      </AnimatedG>
      <AnimatedG translateY={kneeOpen}>
        <Path d="M52,50 C48,56 42,62 38,64" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <Path d="M56,50 C60,56 64,60 62,64" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </AnimatedG>
      <Ellipse cx={50} cy={64} rx={5} ry={2.5} fill={SKIN} opacity={0.6} />
      <Path d="M36,46 C34,52 30,56 28,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M48,46 C50,52 54,56 56,54" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={18} y={68} width={52} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

function DefaultPose() {
  const t = useLoop(3500);
  const breathe = t.interpolate({ inputRange: [0, 1], outputRange: [0, -1.5] });

  return (
    <G>
      <AnimatedG translateY={breathe}>
        <Head cx={50} cy={26} r={6} />
      </AnimatedG>
      <Path d="M50,32 L50,56" stroke={SKIN} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ellipse cx={52} cy={46} rx={6} ry={7} fill={SKIN} opacity={0.6} />
      <Path d="M46,56 C42,62 38,66 36,64" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M54,56 C58,62 62,64 60,66" stroke={SKIN} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Path d="M48,38 C42,42 36,44 34,42" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M52,38 C58,42 64,44 66,42" stroke={SKIN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Rect x={28} y={70} width={44} height={3} rx={1.5} fill={MAT} opacity={0.5} />
    </G>
  );
}

const POSE_MAP: Record<string, () => React.JSX.Element> = {
  'Cat-Cow Stretch': CatCowAnimated,
  'Seated Side Stretch': SeatedSideStretchAnimated,
  'Legs Up The Wall': LegsUpWallAnimated,
  'Gentle Neck Rolls': NeckRollsAnimated,
  "Child's Pose": ChildsPoseAnimated,
  'Butterfly Pose': ButterflyAnimated,
  'Warrior II': WarriorIIAnimated,
  'Supported Squat': SupportedSquatAnimated,
  'Pelvic Tilts': PelvicTiltsAnimated,
  'Standing Pigeon': StandingPigeonAnimated,
  'Side-Lying Relaxation': SideLyingAnimated,
  'Birth Ball Circles': BirthBallAnimated,
  'Deep Squat with Support': DeepSquatAnimated,
  'Labor Breathing': LaborBreathingAnimated,
  'Kegel Exercises': KegelsAnimated,
  'Wall Push-Ups': WallPushUpsAnimated,
  'Reclining Butterfly': RecliningButterflyAnimated,
};

export function YogaPoseIllustration({ poseName, size = 120 }: YogaPoseIllustrationProps) {
  const scheme = useColorScheme() ?? 'light';
  const bgColor = scheme === 'dark' ? '#3A2E4A' : '#EDE4F5';
  const PoseComponent = POSE_MAP[poseName] || DefaultPose;

  return (
    <Figure size={size} bgColor={bgColor}>
      <PoseComponent />
    </Figure>
  );
}
