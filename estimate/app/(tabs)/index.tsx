import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AmbientChart,
  Avatar,
  IconBtn,
  MiniScene,
  SceneOcean,
  WorldPulse,
} from '@/components/estimate';
import { COLOR, MONO, SCENE_DOT_COLOR, SERIF, type SceneKey } from '@/constants/estimate';

const CATEGORIES: { id: string; label: string; n: string; scene: SceneKey }[] = [
  { id: 'geo', label: 'Geography', n: '12', scene: 'mountain' },
  { id: 'scale', label: 'Scale', n: '08', scene: 'ocean' },
  { id: 'time', label: 'Time', n: '10', scene: 'space' },
  { id: 'civ', label: 'Civilization', n: '15', scene: 'stadium' },
];

const RECENT = [
  { q: 'Length of the Nile', a: '6,650 km', g: '5,200 km', acc: 78 },
  { q: 'World population in 1900', a: '1.6 B', g: '2.1 B', acc: 76 },
  { q: 'Speed of sound in air', a: '343 m/s', g: '320 m/s', acc: 93 },
];

function SessionHero({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.hero, pressed && { opacity: 0.94 }]}>
      <SceneOcean />
      <LinearGradient
        colors={['rgba(0,0,0,0.20)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.65)']}
        locations={[0, 0.35, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.heroTopRow}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>TODAY{'’'}S SESSION</Text>
        </View>
        <Text style={styles.heroMeta}>05 · ~3 MIN</Text>
      </View>
      <View style={styles.heroTitleWrap}>
        <Text style={styles.heroTitle}>Scale & speed,{'\n'}under the surface.</Text>
        <Text style={styles.heroSub}>
          Trenches, light-years, cruising altitudes. Feel how big the world really is.
        </Text>
      </View>
      <View style={styles.heroFooter}>
        <View style={styles.sceneDots}>
          {(['ocean', 'space', 'mountain', 'sky', 'stadium'] as SceneKey[]).map((s, i) => (
            <View
              key={s}
              style={[
                styles.sceneDot,
                { backgroundColor: SCENE_DOT_COLOR[s], marginLeft: i ? -10 : 0, zIndex: 5 - i },
              ]}
            />
          ))}
        </View>
        <View style={styles.heroCta}>
          <Text style={styles.heroCtaText}>Begin</Text>
          <Ionicons name="arrow-forward" size={13} color={COLOR.ink} />
        </View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const score = 78;

  return (
    <View style={{ flex: 1, backgroundColor: COLOR.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: COLOR.bg }}>
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <Avatar size={36} name="M" />
            <View style={{ marginLeft: 11 }}>
              <Text style={styles.topName}>Maya</Text>
              <Text style={styles.topSubtitle}>{today}</Text>
            </View>
          </View>
          <View style={styles.topBarRight}>
            <IconBtn name="arrow-down" />
            <IconBtn name="menu" />
          </View>
        </View>
      </SafeAreaView>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 18, paddingTop: 4 }}>
          <SessionHero onPress={() => router.push('/session')} />
        </View>

        <View style={{ paddingHorizontal: 18, paddingTop: 14 }}>
          <WorldPulse />
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 22 }}>
          <View style={styles.sectionMetaRow}>
            <Text style={styles.sectionEyebrow}>YOUR INTUITION</Text>
            <Text style={styles.sectionEyebrowMono}>7-DAY</Text>
          </View>
          <View style={styles.scoreRow}>
            <Text style={styles.scoreNum}>{score}</Text>
            <View style={{ flex: 1, paddingBottom: 6 }}>
              <View style={styles.scoreSubRow}>
                <Text style={styles.scoreOutOf}>out of 100</Text>
                <View style={styles.scoreDeltaChip}>
                  <Ionicons name="caret-up" size={9} color={COLOR.good} />
                  <Text style={styles.scoreDeltaText}>+4</Text>
                </View>
              </View>
              <View style={{ marginTop: 8, marginLeft: -4 }}>
                <AmbientChart width={210} height={50} />
              </View>
            </View>
          </View>
          <View style={styles.daysRow}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <Text key={i} style={styles.daysLetter}>{d}</Text>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 26 }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore by intuition</Text>
            <Text style={styles.sectionLink}>See all</Text>
          </View>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((c) => (
              <View key={c.id} style={styles.categoryCard}>
                <MiniScene scene={c.scene} height={88} />
                <View style={styles.categoryBody}>
                  <View style={styles.categoryBodyRow}>
                    <Text style={styles.categoryLabel}>{c.label}</Text>
                    <Text style={styles.categoryCount}>{c.n}</Text>
                  </View>
                  <Text style={styles.categorySub}>questions</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 26 }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Lately</Text>
            <Text style={styles.sectionLink}>{'↗'}</Text>
          </View>
          <View style={styles.recentCard}>
            {RECENT.map((r, i) => (
              <View
                key={i}
                style={[styles.recentRow, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: COLOR.line }]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.recentQ}>{r.q}</Text>
                  <Text style={styles.recentMeta}>
                    <Text style={{ opacity: 0.7 }}>you</Text> {r.g}  ·  <Text style={{ opacity: 0.7 }}>real</Text> {r.a}
                  </Text>
                </View>
                <View
                  style={[
                    styles.recentChip,
                    { backgroundColor: r.acc >= 85 ? 'rgba(46,125,91,0.1)' : 'rgba(154,123,58,0.12)' },
                  ]}
                >
                  <Text style={[styles.recentChipText, { color: r.acc >= 85 ? COLOR.good : '#9A7B3A' }]}>{r.acc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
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
  topBarRight: { flexDirection: 'row', gap: 8 },
  topName: { fontSize: 15, fontWeight: '600', color: COLOR.ink, letterSpacing: -0.15 },
  topSubtitle: { fontSize: 11.5, color: COLOR.mute, marginTop: 2 },

  hero: {
    height: 296,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#0B1A2C',
    shadowColor: '#142846',
    shadowOpacity: 0.28,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 18 },
    elevation: 8,
  },
  heroTopRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroBadge: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  heroBadgeText: { color: '#fff', fontSize: 10, letterSpacing: 1.2, fontWeight: '500' },
  heroMeta: { color: '#fff', fontFamily: MONO, fontSize: 11, opacity: 0.85, letterSpacing: 0.4 },
  heroTitleWrap: { position: 'absolute', left: 18, right: 18, bottom: 80 },
  heroTitle: { color: '#fff', fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, lineHeight: 46, letterSpacing: -1 },
  heroSub: { color: 'rgba(255,255,255,0.78)', fontSize: 12.5, lineHeight: 18, marginTop: 10, maxWidth: 280 },
  heroFooter: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sceneDots: { flexDirection: 'row', alignItems: 'center' },
  sceneDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.45)' },
  heroCta: {
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  heroCtaText: { color: COLOR.ink, fontSize: 13.5, fontWeight: '500', letterSpacing: -0.13 },

  sectionMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  sectionEyebrow: { fontSize: 11, letterSpacing: 1.3, color: COLOR.mute },
  sectionEyebrowMono: { fontSize: 11, color: COLOR.mute, fontFamily: MONO, letterSpacing: 0.5 },
  scoreRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 14 },
  scoreNum: { fontFamily: SERIF, fontSize: 96, lineHeight: 110, color: COLOR.ink, letterSpacing: -2, includeFontPadding: false },
  scoreSubRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  scoreOutOf: { fontSize: 11, color: COLOR.mute },
  scoreDeltaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(46,125,91,0.12)',
  },
  scoreDeltaText: { color: COLOR.good, fontSize: 10.5, fontWeight: '500', fontFamily: MONO },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4, paddingLeft: 132 },
  daysLetter: { fontFamily: MONO, fontSize: 9.5, color: COLOR.mute, letterSpacing: 0.8 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 },
  sectionTitle: { fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, lineHeight: 28, color: COLOR.ink, letterSpacing: -0.4 },
  sectionLink: { fontSize: 11.5, color: COLOR.mute },

  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  categoryCard: {
    flexBasis: '48.5%',
    flexGrow: 1,
    backgroundColor: COLOR.bgCard,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    overflow: 'hidden',
  },
  categoryBody: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12 },
  categoryBodyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  categoryLabel: { fontSize: 14, fontWeight: '500', color: COLOR.ink },
  categoryCount: { fontFamily: MONO, fontSize: 10, color: COLOR.mute },
  categorySub: { fontSize: 11, color: COLOR.mute, marginTop: 2 },

  recentCard: {
    backgroundColor: COLOR.bgCard,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLOR.line,
    overflow: 'hidden',
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  recentQ: { fontSize: 13.5, color: COLOR.ink, fontWeight: '500' },
  recentMeta: { fontSize: 11.5, color: COLOR.mute, fontFamily: MONO, marginTop: 2 },
  recentChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  recentChipText: { fontFamily: MONO, fontSize: 12.5 },
});
