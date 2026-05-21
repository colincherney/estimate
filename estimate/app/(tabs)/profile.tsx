import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/estimate';
import { COLOR, MONO, SERIF } from '@/constants/estimate';

const STATS = [
  { l: 'BEST STREAK', v: '14', u: 'days' },
  { l: 'AVG ACCURACY', v: '78', u: '%' },
  { l: 'CLOSEST YET', v: '99', u: '%' },
];

const SETTINGS = [
  { label: 'Daily reminder', meta: '8:00am', icon: 'notifications-outline' as const },
  { label: 'Sound & haptics', meta: 'On', icon: 'volume-medium-outline' as const },
  { label: 'Difficulty', meta: 'Adaptive', icon: 'speedometer-outline' as const },
  { label: 'Notifications', meta: '', icon: 'mail-outline' as const },
];

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingHorizontal: 26, paddingTop: 20 }}>
            <Avatar size={72} name="M" />
            <Text style={styles.name}>Maya Patel</Text>
            <Text style={styles.meta}>Member since March · 47 sessions</Text>

            <View style={styles.statGrid}>
              {STATS.map((s) => (
                <View key={s.l} style={styles.statCard}>
                  <Text style={styles.statLabel}>{s.l}</Text>
                  <View style={styles.statValueRow}>
                    <Text style={styles.statValue}>{s.v}</Text>
                    <Text style={styles.statUnit}>{s.u}</Text>
                  </View>
                </View>
              ))}
            </View>

            <Text style={styles.section}>Settings</Text>
            <View style={styles.card}>
              {SETTINGS.map((row, i) => (
                <View
                  key={row.label}
                  style={[
                    styles.row,
                    i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: COLOR.line },
                  ]}
                >
                  <Ionicons name={row.icon} size={18} color={COLOR.ink2} />
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  {!!row.meta && <Text style={styles.rowMeta}>{row.meta}</Text>}
                  <Ionicons name="chevron-forward" size={16} color={COLOR.mute} />
                </View>
              ))}
            </View>

            <View style={[styles.card, { marginTop: 14 }]}>
              <View style={styles.row}>
                <Ionicons name="log-out-outline" size={18} color={COLOR.warn} />
                <Text style={[styles.rowLabel, { color: COLOR.warn }]}>Sign out</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  name: { fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, lineHeight: 48, letterSpacing: -0.6, color: COLOR.ink, marginTop: 18, includeFontPadding: false },
  meta: { fontSize: 13, color: COLOR.mute, marginTop: 2 },

  statGrid: { flexDirection: 'row', gap: 10, marginTop: 26 },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    backgroundColor: COLOR.bgCard,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
  },
  statLabel: { fontSize: 10.5, letterSpacing: 0.8, color: COLOR.mute },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 3, marginTop: 6 },
  statValue: { fontFamily: SERIF, fontSize: 30, lineHeight: 36, letterSpacing: -0.3, color: COLOR.ink, includeFontPadding: false },
  statUnit: { fontSize: 11, color: COLOR.mute, fontFamily: MONO },

  section: { marginTop: 28, fontSize: 13, color: COLOR.ink, fontWeight: '500', marginBottom: 10 },
  card: {
    backgroundColor: COLOR.bgCard,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 13 },
  rowLabel: { flex: 1, fontSize: 13.5, color: COLOR.ink },
  rowMeta: { fontSize: 12, color: COLOR.mute, fontFamily: MONO },
});
