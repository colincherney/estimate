import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { COLOR, MONO, SERIF, type SceneKey } from '@/constants/estimate';

// ─── Scenes (cinematic gradient backgrounds) ──────────────────
export function SceneOcean() {
  return (
    <LinearGradient
      colors={['#4A6E8A', '#1F3A56', '#0B1A2C', '#02070F']}
      locations={[0, 0.25, 0.6, 1]}
      style={StyleSheet.absoluteFill}
    />
  );
}

export function SceneSky() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={['#6E94C7', '#8FAED6', '#C8D9EA', '#E3EAF2']}
        locations={[0, 0.35, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          position: 'absolute',
          top: '15%',
          right: '-15%',
          width: 320,
          height: 320,
          borderRadius: 160,
          backgroundColor: 'rgba(255,236,200,0.45)',
        }}
      />
    </View>
  );
}

export function SceneSpace() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={['#F4B97E', '#C57A4F', '#6B3A4F', '#1E1A35', '#050416']}
        locations={[0, 0.18, 0.45, 0.75, 1]}
        start={{ x: 0.2, y: 0.3 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: '#FFD88E',
          shadowColor: '#FFD88E',
          shadowOpacity: 0.7,
          shadowRadius: 30,
          shadowOffset: { width: 0, height: 0 },
        }}
      />
    </View>
  );
}

export function SceneMountain() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={['#D9C6B0', '#B8B5BD', '#6E7A8A', '#2E3848']}
        locations={[0, 0.35, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
        <Path d="M 0 130 L 60 100 L 110 120 L 160 80 L 220 110 L 280 75 L 340 105 L 400 90 L 400 200 L 0 200 Z" fill="#4A5566" fillOpacity={0.85} />
        <Path d="M 60 200 L 200 60 L 230 95 L 250 80 L 320 200 Z" fill="#2E3848" />
        <Path d="M 188 92 L 200 60 L 230 95 L 220 100 L 212 88 L 202 96 L 195 90 Z" fill="#F4F1EB" />
      </Svg>
    </View>
  );
}

export function SceneStadium() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={['#E89A4A', '#B05E2E', '#3E2638', '#0E0A18']}
        locations={[0, 0.25, 0.6, 1]}
        start={{ x: 0.5, y: 0.65 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          position: 'absolute',
          top: '55%',
          left: '7.5%',
          right: '7.5%',
          height: 70,
          borderRadius: 999,
          backgroundColor: '#1F4A2C',
          opacity: 0.85,
        }}
      />
    </View>
  );
}

export const SCENES = {
  ocean: SceneOcean,
  sky: SceneSky,
  space: SceneSpace,
  mountain: SceneMountain,
  stadium: SceneStadium,
} as const;

// ─── Avatar ───────────────────────────────────────────────────
export function Avatar({ size = 36, name = 'M' }: { size?: number; name?: string }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }}>
      <LinearGradient
        colors={['#C4D2E8', '#8FA4C6', '#5E7CA8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}
      >
        <Text style={{ color: '#fff', fontFamily: SERIF, fontStyle: 'italic', fontSize: size * 0.5 }}>{name}</Text>
      </LinearGradient>
    </View>
  );
}

// ─── Icon button (light or dark variant) ──────────────────────
export function IconBtn({
  name,
  dark = false,
  onPress,
}: {
  name: keyof typeof Ionicons.glyphMap;
  dark?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 34,
          height: 34,
          borderRadius: 17,
          backgroundColor: dark ? 'rgba(255,255,255,0.18)' : 'rgba(26,26,26,0.05)',
          alignItems: 'center',
          justifyContent: 'center',
        },
        pressed && { opacity: 0.6 },
      ]}
    >
      <Ionicons name={name} size={16} color={dark ? '#fff' : COLOR.ink2} />
    </Pressable>
  );
}

// ─── Ambient line chart ───────────────────────────────────────
export function AmbientChart({
  width = 210,
  height = 50,
  color = COLOR.accent,
}: {
  width?: number;
  height?: number;
  color?: string;
}) {
  const points = useMemo(
    () =>
      Array.from(
        { length: 24 },
        (_, i) => 0.4 + 0.25 * Math.sin(i * 0.7) + 0.15 * Math.sin(i * 0.31 + 1.3) + 0.05 * Math.cos(i * 2),
      ),
    [],
  );
  const stepX = width / (points.length - 1);
  const toY = (p: number) => height - (p * (height - 12) + 6);

  let d = `M 0 ${toY(points[0])}`;
  for (let i = 1; i < points.length; i++) {
    const x = i * stepX;
    const y = toY(points[i]);
    const cx = (i - 0.5) * stepX;
    const cy = (toY(points[i - 1]) + y) / 2;
    d += ` Q ${cx} ${toY(points[i - 1])}, ${cx} ${cy} T ${x} ${y}`;
  }

  const dotI = Math.floor(points.length * 0.72);
  const dotX = width * 0.72;
  const dotY = toY(points[dotI]);

  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgLinearGradient id="ac-fade" x1="0" x2="1" y1="0" y2="0">
          <Stop offset="0" stopColor={color} stopOpacity="0" />
          <Stop offset="0.15" stopColor={color} stopOpacity="0.6" />
          <Stop offset="0.85" stopColor={color} stopOpacity="0.6" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </SvgLinearGradient>
      </Defs>
      <Path d={d} stroke="url(#ac-fade)" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Circle cx={dotX} cy={dotY} r={6} fill={color} fillOpacity={0.15} />
      <Circle cx={dotX} cy={dotY} r={2.6} fill={color} />
    </Svg>
  );
}

// ─── Histogram bar chart ─────────────────────────────────────
export function Histogram({
  width = 326,
  height = 140,
  bars,
  color = COLOR.accent,
}: {
  width?: number;
  height?: number;
  bars: number[];
  color?: string;
}) {
  const n = bars.length;
  const barW = (width - (n - 1) * 3) / n;
  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgLinearGradient id="hist-grad" x1="0" x2="0" y1="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.95" />
          <Stop offset="1" stopColor={color} stopOpacity="0.35" />
        </SvgLinearGradient>
      </Defs>
      {bars.map((v, i) => {
        const h = Math.max(3, v * (height - 8));
        const x = i * (barW + 3);
        const y = height - h;
        return <Rect key={i} x={x} y={y} width={barW} height={h} rx={barW / 2.5} fill="url(#hist-grad)" />;
      })}
    </Svg>
  );
}

// ─── Mini cinematic thumbnail ────────────────────────────────
export function MiniScene({ scene, height = 88 }: { scene: SceneKey; height?: number }) {
  const Scene = SCENES[scene];
  return (
    <View style={{ height, borderRadius: 12, overflow: 'hidden' }}>
      <Scene />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.25)']}
        locations={[0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

// ─── World Pulse cycling ticker ──────────────────────────────
const PULSE_ITEMS = [
  { v: '9,847', l: 'flights airborne right now' },
  { v: '1.3 M', l: 'people in the air this minute' },
  { v: '384,400 km', l: 'to the moon, this instant' },
  { v: '14.7 km/s', l: 'Earth’s speed around the sun' },
  { v: '8.1 B', l: 'humans alive on the planet' },
  { v: '63 %', l: 'of Earth covered by deep ocean' },
];

export function WorldPulse() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % PULSE_ITEMS.length), 3400);
    return () => clearInterval(t);
  }, []);
  const it = PULSE_ITEMS[i];
  return (
    <View style={styles.pulseCard}>
      <View style={styles.pulseDotHalo}>
        <View style={styles.pulseDot} />
      </View>
      <Text style={styles.pulseLabel}>Right now</Text>
      <View style={styles.pulseTextRow}>
        <Text style={styles.pulseValue} numberOfLines={1}>{it.v}</Text>
        <Text style={styles.pulseDescription} numberOfLines={1}>{it.l}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pulseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    backgroundColor: COLOR.bgCard,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    gap: 10,
  },
  pulseDotHalo: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(217,75,59,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D94B3B' },
  pulseLabel: {
    fontSize: 10,
    letterSpacing: 1.4,
    color: COLOR.mute,
    fontFamily: MONO,
  },
  pulseTextRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    marginLeft: 6,
    gap: 8,
    overflow: 'hidden',
  },
  pulseValue: {
    fontFamily: SERIF,
    fontStyle: 'italic',
    fontSize: 22,
    lineHeight: 28,
    color: COLOR.ink,
    letterSpacing: -0.4,
    includeFontPadding: false,
  },
  pulseDescription: {
    fontSize: 11.5,
    color: COLOR.mute,
    flexShrink: 1,
  },
});
