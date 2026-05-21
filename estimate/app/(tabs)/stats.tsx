import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar, Histogram, IconBtn } from '@/components/estimate';
import { COLOR, MONO, SERIF } from '@/constants/estimate';

const RANGES = ['1D', '1W', '1M', 'All'] as const;
type Range = (typeof RANGES)[number];

const CATEGORY_ROWS = [
  { l: 'Geography', v: 84, t: '12 sessions' },
  { l: 'Scale', v: 72, t: '8 sessions' },
  { l: 'Time', v: 91, t: '10 sessions' },
  { l: 'Civilization', v: 68, t: '15 sessions' },
  { l: 'Science', v: 76, t: '6 sessions' },
];

export default function StatsScreen() {
  const [range, setRange] = useState<Range>('1W');
  const bars = useMemo(() => {
    const n = range === '1D' ? 24 : range === '1W' ? 7 : range === '1M' ? 30 : 12;
    return Array.from(
      { length: n },
      (_, i) => 0.35 + 0.5 * Math.abs(Math.sin(i * 0.6 + (range === '1W' ? 1 : 2))) + (i % 5 === 0 ? 0.1 : 0),
    );
  }, [range]);

  return (
    <View style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: COLOR.bg }}>
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <Avatar size={36} name="M" />
            <View style={{ marginLeft: 11 }}>
              <Text style={styles.topName}>Maya</Text>
              <Text style={styles.topSubtitle}>Intuition over time</Text>
            </View>
          </View>
          <IconBtn name="options" />
        </View>
      </SafeAreaView>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 22 }}>
          <View style={styles.rangeRow}>
            {RANGES.map((r) => (
              <Pressable
                key={r}
                onPress={() => setRange(r)}
                style={({ pressed }) => [
                  styles.rangePill,
                  range === r && styles.rangePillActive,
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text style={[styles.rangePillText, range === r && styles.rangePillTextActive]}>{r}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 24 }}>
          <Text style={styles.sectionLabel}>Average accuracy</Text>
          <View style={styles.avgRow}>
            <Text style={styles.avgNum}>78</Text>
            <Text style={styles.avgPct}>%</Text>
            <View style={styles.sharpChip}>
              <Text style={styles.sharpChipText}>Sharp</Text>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 18 }}>
          <View style={{ marginLeft: -4 }}>
            <Histogram width={326} height={140} bars={bars} />
          </View>
          <View style={styles.histAxis}>
            {axisLabels(range).map((l, i) => (
              <Text key={i} style={styles.axisLabel}>{l}</Text>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 24 }}>
          <Text style={styles.subhead}>By intuition type</Text>
          <View style={styles.catCard}>
            {CATEGORY_ROWS.map((row, i) => (
              <View
                key={row.l}
                style={[
                  styles.catRow,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: COLOR.line },
                ]}
              >
                <Text style={styles.catLabel}>{row.l}</Text>
                <View style={styles.catTrack}>
                  <View style={[styles.catFill, { width: `${row.v}%` }]} />
                </View>
                <Text style={styles.catValue}>{row.v}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 24 }}>
          <Text style={styles.subhead}>Recent peaks</Text>
          <View style={styles.peaksCard}>
            <View style={styles.peakRow}>
              <Ionicons name="trophy" size={18} color={COLOR.good} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.peakLabel}>Best session this week</Text>
                <Text style={styles.peakMeta}>Wednesday — 4 of 5 within 10%</Text>
              </View>
              <Text style={styles.peakValue}>92</Text>
            </View>
            <View style={[styles.peakRow, { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: COLOR.line }]}>
              <Ionicons name="flash" size={18} color={'#9A7B3A'} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.peakLabel}>Sharpest single guess</Text>
                <Text style={styles.peakMeta}>Speed of sound — within 7 m/s</Text>
              </View>
              <Text style={styles.peakValue}>99</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function axisLabels(r: Range) {
  if (r === '1W') return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  if (r === '1M') return ['Apr 21', 'May 5', 'May 20'];
  if (r === '1D') return ['6am', '12pm', '6pm', 'now'];
  return ['Jan', 'Apr', 'Jul', 'Oct'];
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 18,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center' },
  topName: { fontSize: 15, fontWeight: '600', color: COLOR.ink, letterSpacing: -0.15 },
  topSubtitle: { fontSize: 11.5, color: COLOR.mute, marginTop: 2 },

  rangeRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(26,26,26,0.05)',
    borderRadius: 999,
    padding: 4,
    gap: 4,
  },
  rangePill: { flex: 1, height: 32, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  rangePillActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  rangePillText: { fontSize: 12.5, fontWeight: '500', color: COLOR.mute },
  rangePillTextActive: { color: COLOR.ink },

  sectionLabel: { fontSize: 12.5, color: COLOR.mute },
  avgRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 4, gap: 8 },
  avgNum: { fontFamily: SERIF, fontSize: 96, lineHeight: 110, color: COLOR.ink, letterSpacing: -2, includeFontPadding: false },
  avgPct: { fontSize: 18, color: COLOR.mute, paddingBottom: 10, fontFamily: MONO },
  sharpChip: {
    marginLeft: 'auto',
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(154,178,200,0.25)',
  },
  sharpChipText: { color: COLOR.accent, fontSize: 11.5, fontWeight: '500' },

  histAxis: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  axisLabel: { fontSize: 10.5, color: COLOR.mute, fontFamily: MONO },

  subhead: { fontSize: 13, color: COLOR.ink, fontWeight: '500', marginBottom: 10 },
  catCard: {
    backgroundColor: COLOR.bgCard,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    overflow: 'hidden',
  },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  catLabel: { flex: 1, fontFamily: SERIF, fontStyle: 'italic', fontSize: 18, lineHeight: 22, color: COLOR.ink },
  catTrack: { width: 80, height: 4, borderRadius: 2, backgroundColor: 'rgba(0,0,0,0.06)', overflow: 'hidden' },
  catFill: { height: '100%', backgroundColor: COLOR.accent, borderRadius: 2 },
  catValue: { fontFamily: MONO, fontSize: 12.5, color: COLOR.ink2, width: 28, textAlign: 'right' },

  peaksCard: {
    backgroundColor: COLOR.bgCard,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    overflow: 'hidden',
  },
  peakRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  peakLabel: { fontSize: 13.5, color: COLOR.ink, fontWeight: '500' },
  peakMeta: { fontSize: 11.5, color: COLOR.mute, marginTop: 2 },
  peakValue: { fontFamily: SERIF, fontSize: 22, lineHeight: 28, color: COLOR.ink, letterSpacing: -0.5 },
});
