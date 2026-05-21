import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR, MONO, QUESTIONS, SERIF, accColor, accLabel, formatN } from '@/constants/estimate';

type Result = { id: string; guess: number; acc: number };

export default function SummaryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ results?: string }>();

  const results: Result[] = useMemo(() => {
    if (!params.results) {
      return QUESTIONS.map((q) => ({ id: q.id, guess: q.actual, acc: 0.78 }));
    }
    try {
      const parsed = JSON.parse(params.results);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [params.results]);

  const avg = results.length ? results.reduce((s, r) => s + r.acc, 0) / results.length : 0;
  const avgPct = Math.round(avg * 100);
  const best = results.reduce((b, r) => (r.acc > b.acc ? r : b), results[0]);
  const bestQuestion = best ? QUESTIONS.find((q) => q.id === best.id) : null;

  return (
    <View style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 26, paddingTop: 12, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.eyebrow}>SESSION COMPLETE</Text>
          <Text style={styles.title}>
            You felt your way{'\n'}to {accLabel(avg).toLowerCase()} today.
          </Text>

          <View style={styles.avgRow}>
            <Text style={styles.avgNum}>{avgPct}</Text>
            <Text style={styles.avgPct}>% avg</Text>
          </View>

          <View style={styles.divider} />

          <View style={{ marginTop: 4 }}>
            {results.map((r, i) => {
              const q = QUESTIONS.find((q) => q.id === r.id);
              if (!q) return null;
              const acc = r.acc;
              const color = accColor(acc);
              const bg =
                acc >= 0.8 ? 'rgba(46,125,91,0.12)' : acc >= 0.5 ? 'rgba(154,123,58,0.12)' : 'rgba(199,107,59,0.13)';
              return (
                <View
                  key={i}
                  style={[
                    styles.row,
                    i < results.length - 1 && {
                      borderBottomWidth: StyleSheet.hairlineWidth,
                      borderBottomColor: COLOR.line,
                    },
                  ]}
                >
                  <Text style={styles.rowIdx}>{String(i + 1).padStart(2, '0')}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowQ} numberOfLines={1}>{q.prompt.replace(/\?$/, '')}</Text>
                    <Text style={styles.rowMeta}>
                      {formatN(r.guess)} → {formatN(q.actual)} {q.unit}
                    </Text>
                  </View>
                  <View style={[styles.rowChip, { backgroundColor: bg }]}>
                    <Text style={[styles.rowChipText, { color }]}>{Math.round(acc * 100)}%</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {best && bestQuestion && (
            <View style={styles.bestCard}>
              <Text style={styles.bestEyebrow}>SHARPEST INTUITION</Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 }}>
                <Text style={styles.bestCategory}>{bestQuestion.category}</Text>
                <Text style={styles.bestBody}>— you were {Math.round(best.acc * 100)}% on the mark.</Text>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            onPress={() => router.replace('/session')}
            style={({ pressed }) => [styles.ctaSecondary, pressed && { opacity: 0.7 }]}
          >
            <Text style={styles.ctaSecondaryText}>Play again</Text>
          </Pressable>
          <Pressable
            onPress={() => router.replace('/(tabs)')}
            style={({ pressed }) => [styles.ctaPrimary, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.ctaPrimaryText}>Done</Text>
            <Ionicons name="arrow-forward" size={14} color="#fff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  eyebrow: { fontSize: 11, letterSpacing: 1.3, color: COLOR.mute, marginBottom: 14 },
  title: { fontFamily: SERIF, fontStyle: 'italic', fontSize: 36, lineHeight: 42, letterSpacing: -0.6, color: COLOR.ink },
  avgRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 28 },
  avgNum: { fontFamily: SERIF, fontSize: 120, lineHeight: 138, color: COLOR.ink, letterSpacing: -3, includeFontPadding: false },
  avgPct: { fontSize: 18, color: COLOR.mute, paddingBottom: 14 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: COLOR.line, marginTop: 20, marginBottom: 14 },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  rowIdx: { width: 22, fontFamily: MONO, fontSize: 11, color: COLOR.mute },
  rowQ: { fontSize: 13.5, color: COLOR.ink, fontWeight: '500', letterSpacing: -0.05 },
  rowMeta: { fontSize: 11.5, color: COLOR.mute, marginTop: 1, fontFamily: MONO },
  rowChip: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 999 },
  rowChipText: { fontFamily: MONO, fontSize: 12.5 },

  bestCard: {
    marginTop: 18,
    padding: 14,
    backgroundColor: COLOR.bgCard,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
  },
  bestEyebrow: { fontSize: 11, letterSpacing: 0.9, color: COLOR.mute, marginBottom: 6 },
  bestCategory: { fontFamily: SERIF, fontStyle: 'italic', fontSize: 17, lineHeight: 22, color: COLOR.ink },
  bestBody: { fontSize: 14, color: COLOR.ink, lineHeight: 20 },

  footer: { flexDirection: 'row', paddingHorizontal: 24, paddingTop: 12, gap: 10 },
  ctaSecondary: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaSecondaryText: { fontSize: 15, fontWeight: '500', color: COLOR.ink },
  ctaPrimary: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLOR.ink,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  ctaPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '500' },
});
