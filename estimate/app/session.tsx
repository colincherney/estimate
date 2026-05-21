import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SCENES } from '@/components/estimate';
import {
  COLOR,
  MONO,
  QUESTIONS,
  SERIF,
  accColor,
  accLabel,
  accuracy,
  formatN,
  type Question,
} from '@/constants/estimate';

type Result = { id: string; guess: number; acc: number };

export default function SessionScreen() {
  const router = useRouter();
  const [qIdx, setQIdx] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [revealing, setRevealing] = useState(false);
  const [lastGuess, setLastGuess] = useState<number | null>(null);

  const question = QUESTIONS[qIdx];

  const handleSubmit = (g: number) => {
    const acc = accuracy(g, question.actual);
    setLastGuess(g);
    setResults((r) => [...r, { id: question.id, guess: g, acc }]);
    setRevealing(true);
  };

  const handleNext = () => {
    if (qIdx + 1 >= QUESTIONS.length) {
      const finalResults = [...results];
      router.replace({
        pathname: '/summary',
        params: { results: JSON.stringify(finalResults) },
      });
    } else {
      setRevealing(false);
      setQIdx(qIdx + 1);
    }
  };

  if (revealing && lastGuess !== null) {
    return (
      <RevealView
        question={question}
        guess={lastGuess}
        isLast={qIdx + 1 >= QUESTIONS.length}
        onNext={handleNext}
      />
    );
  }

  return (
    <QuestionView
      question={question}
      index={qIdx}
      total={QUESTIONS.length}
      onSubmit={handleSubmit}
      onBack={() => router.back()}
    />
  );
}

// ─── Question view ───────────────────────────────────────────
function QuestionView({
  question,
  index,
  total,
  onSubmit,
  onBack,
}: {
  question: Question;
  index: number;
  total: number;
  onSubmit: (g: number) => void;
  onBack: () => void;
}) {
  const Scene = SCENES[question.scene];
  const [v, setV] = useState(question.start);

  useEffect(() => {
    setV(question.start);
  }, [question.id, question.start]);

  return (
    <View style={{ flex: 1, backgroundColor: '#0B1A2C' }}>
      <Scene />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.55)']}
        locations={[0, 0.3, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View style={styles.qTop}>
          <Pressable onPress={onBack} style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}>
            <Ionicons name="chevron-back" size={16} color="#fff" />
          </Pressable>
          <View style={styles.progressRow}>
            {Array.from({ length: total }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.progressBar,
                  { backgroundColor: i <= index ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.28)' },
                ]}
              />
            ))}
          </View>
          <Text style={styles.qCount}>
            {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </Text>
        </View>

        <View style={styles.qChipWrap}>
          <View style={styles.qChip}>
            <Text style={styles.qChipText}>{question.category.toUpperCase()} · {question.chip}</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, marginTop: 18 }}>
          <Text style={styles.qPrompt}>{question.prompt}</Text>
        </View>

        <View style={{ flex: 1 }} />

        <View style={styles.qReadout}>
          <Text style={styles.qReadoutLabel}>YOUR ESTIMATE</Text>
          <View style={styles.qReadoutRow}>
            <Text style={styles.qReadoutValue}>{formatN(v)}</Text>
            <Text style={styles.qReadoutUnit}>{question.unit}</Text>
          </View>
        </View>

        <EstimateSlider min={question.min} max={question.max} step={question.step} value={v} onChange={setV} />

        <View style={{ paddingHorizontal: 24, paddingTop: 18 }}>
          <Pressable
            onPress={() => onSubmit(v)}
            style={({ pressed }) => [styles.qCta, pressed && { opacity: 0.92 }]}
          >
            <Text style={styles.qCtaText}>Lock in estimate</Text>
            <Ionicons name="arrow-forward" size={14} color={COLOR.ink} />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

// ─── Estimate slider ─────────────────────────────────────────
function EstimateSlider({
  min,
  max,
  step,
  value,
  onChange,
}: {
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const [trackWidth, setTrackWidth] = useState(0);
  const trackXRef = useRef(0);
  const trackRef = useRef<View>(null);
  const valueRef = useRef(value);
  valueRef.current = value;
  const widthRef = useRef(0);
  widthRef.current = trackWidth;

  const updateFromX = (clientX: number) => {
    if (widthRef.current <= 0) return;
    const local = clientX - trackXRef.current;
    const p = Math.max(0, Math.min(1, local / widthRef.current));
    let next = min + p * (max - min);
    next = Math.round(next / step) * step;
    if (next !== valueRef.current) {
      Haptics.selectionAsync().catch(() => {});
      onChange(next);
    }
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => updateFromX(e.nativeEvent.pageX),
        onPanResponderMove: (e) => updateFromX(e.nativeEvent.pageX),
      }),
    [min, max, step],
  );

  const onLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
    trackRef.current?.measureInWindow((x) => {
      trackXRef.current = x;
    });
  };

  const pct = max === min ? 0 : (value - min) / (max - min);

  return (
    <View style={{ paddingHorizontal: 32 }}>
      <View style={styles.sliderRange}>
        <Text style={styles.sliderRangeText}>{formatN(min)}</Text>
        <Text style={styles.sliderRangeText}>{formatN(max)}</Text>
      </View>
      <View
        ref={trackRef}
        onLayout={onLayout}
        {...panResponder.panHandlers}
        style={styles.sliderTrack}
      >
        <View style={styles.sliderTicks} pointerEvents="none">
          {Array.from({ length: 31 }).map((_, i) => {
            const tp = i / 30;
            const active = tp <= pct + 0.001;
            return (
              <View
                key={i}
                style={{
                  width: 1.5,
                  height: i % 5 === 0 ? 20 : 12,
                  borderRadius: 1,
                  backgroundColor: active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.28)',
                }}
              />
            );
          })}
        </View>
        <View
          pointerEvents="none"
          style={[
            styles.sliderThumb,
            { left: Math.max(0, Math.min(trackWidth - 28, pct * trackWidth - 14)) },
          ]}
        >
          <View style={styles.sliderThumbBar} />
        </View>
      </View>
    </View>
  );
}

// ─── Reveal view ─────────────────────────────────────────────
function RevealView({
  question,
  guess,
  isLast,
  onNext,
}: {
  question: Question;
  guess: number;
  isLast: boolean;
  onNext: () => void;
}) {
  const Scene = SCENES[question.scene];
  const acc = accuracy(guess, question.actual);
  const accPct = Math.round(acc * 100);
  const label = accLabel(acc);
  const col = accColor(acc);

  const fill = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    fill.setValue(0);
    Animated.timing(fill, {
      toValue: acc,
      duration: 1100,
      delay: 250,
      useNativeDriver: false,
    }).start();
  }, [question.id, acc, fill]);

  return (
    <View style={{ flex: 1, backgroundColor: '#0F0F0F' }}>
      <View style={[StyleSheet.absoluteFill, { opacity: 0.5 }]}>
        <Scene />
      </View>
      <LinearGradient
        colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.65)', 'rgba(0,0,0,0.9)']}
        locations={[0, 0.6, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, paddingHorizontal: 26 }}>
        <Text style={styles.rEyebrow}>
          {question.category.toUpperCase()} · QUESTION {QUESTIONS.findIndex((q) => q.id === question.id) + 1}
        </Text>
        <Text style={styles.rPrompt}>{question.prompt}</Text>

        <View style={styles.rBlock}>
          <Text style={styles.rLabel}>YOU SAID</Text>
          <View style={styles.rValueRow}>
            <Text style={styles.rValueSmall}>{formatN(guess)}</Text>
            <Text style={styles.rUnit}>{question.unit}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View>
          <Text style={styles.rLabel}>ACTUAL</Text>
          <View style={styles.rValueRow}>
            <Text style={styles.rValueBig}>{formatN(question.actual)}</Text>
            <Text style={styles.rUnit}>{question.unit}</Text>
          </View>
        </View>

        <View style={{ marginTop: 28 }}>
          <View style={styles.rAccRow}>
            <Text style={styles.rAccLabel}>Accuracy</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
              <Text style={[styles.rAccBadge, { color: '#fff' }]}>{label}</Text>
              <Text style={[styles.rAccPct, { color: col }]}>{accPct}%</Text>
            </View>
          </View>
          <View style={styles.rTrack}>
            <Animated.View
              style={[
                styles.rFill,
                {
                  width: fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                  backgroundColor: col,
                },
              ]}
            />
          </View>
        </View>

        <View style={{ marginTop: 28, flex: 1 }}>
          <Text style={styles.rLabel}>THE INTUITION</Text>
          <Text style={styles.rInsight}>{question.insight}</Text>
        </View>

        <Pressable
          onPress={onNext}
          style={({ pressed }) => [styles.qCta, { marginBottom: 8 }, pressed && { opacity: 0.92 }]}
        >
          <Text style={styles.qCtaText}>{isLast ? 'See your session' : 'Next question'}</Text>
          <Ionicons name="arrow-forward" size={14} color={COLOR.ink} />
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  qTop: {
    paddingHorizontal: 22,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRow: { flexDirection: 'row', gap: 4 },
  progressBar: { height: 3, width: 24, borderRadius: 2 },
  qCount: { fontFamily: MONO, fontSize: 12, color: 'rgba(255,255,255,0.85)' },

  qChipWrap: { alignItems: 'center', marginTop: 26 },
  qChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  qChipText: { color: '#fff', fontSize: 11, fontWeight: '500', letterSpacing: 0.4 },

  qPrompt: { color: '#fff', fontFamily: SERIF, fontStyle: 'italic', fontSize: 30, lineHeight: 36, letterSpacing: -0.4 },

  qReadout: { alignItems: 'center', marginBottom: 22 },
  qReadoutLabel: { fontSize: 11, letterSpacing: 1.1, color: 'rgba(255,255,255,0.65)' },
  qReadoutRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 6 },
  qReadoutValue: {
    fontFamily: SERIF,
    fontSize: 76,
    lineHeight: 88,
    color: '#fff',
    letterSpacing: -1.5,
    includeFontPadding: false,
  },
  qReadoutUnit: { color: 'rgba(255,255,255,0.75)', fontSize: 16, paddingBottom: 10 },

  qCta: {
    height: 58,
    borderRadius: 29,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  qCtaText: { color: COLOR.ink, fontSize: 16, fontWeight: '500', letterSpacing: -0.16 },

  sliderRange: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  sliderRangeText: { fontFamily: MONO, fontSize: 10.5, color: 'rgba(255,255,255,0.55)' },
  sliderTrack: { height: 44, justifyContent: 'center' },
  sliderTicks: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sliderThumb: {
    position: 'absolute',
    top: 4,
    width: 28,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  sliderThumbBar: { width: 2, height: 18, borderRadius: 1, backgroundColor: 'rgba(26,26,26,0.7)' },

  rEyebrow: { color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: 1.3, marginTop: 24 },
  rPrompt: {
    color: 'rgba(255,255,255,0.85)',
    fontFamily: SERIF,
    fontStyle: 'italic',
    fontSize: 22,
    lineHeight: 28,
    marginTop: 12,
    marginBottom: 28,
  },
  rBlock: {},
  rLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: 0.9 },
  rValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 4 },
  rValueSmall: { color: '#fff', fontFamily: SERIF, fontSize: 38, lineHeight: 44, letterSpacing: -0.6, includeFontPadding: false },
  rValueBig: { color: '#fff', fontFamily: SERIF, fontSize: 56, lineHeight: 64, letterSpacing: -1, includeFontPadding: false },
  rUnit: { color: 'rgba(255,255,255,0.6)', fontSize: 16 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 18 },

  rAccRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 },
  rAccLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  rAccBadge: { fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, lineHeight: 26 },
  rAccPct: { fontFamily: MONO, fontSize: 13 },
  rTrack: { height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' },
  rFill: { height: '100%', borderRadius: 4 },

  rInsight: { color: 'rgba(255,255,255,0.88)', fontSize: 15, lineHeight: 22, marginTop: 8 },
});
