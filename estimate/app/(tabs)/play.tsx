import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SceneOcean } from '@/components/estimate';
import { COLOR, MONO, QUESTIONS, SCENE_DOT_COLOR, SERIF } from '@/constants/estimate';

export default function PlayScreen() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: '#0B1A2C' }}>
      <SceneOcean />
      <LinearGradient
        colors={['rgba(0,0,0,0.45)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.85)']}
        locations={[0, 0.35, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.eyebrow}>TODAY{'’'}S SESSION</Text>
            <Text style={styles.dateMeta}>05 · ~3 MIN</Text>
          </View>

          <View style={styles.titleWrap}>
            <Text style={styles.title}>Scale & speed,{'\n'}under the surface.</Text>
            <Text style={styles.sub}>
              Five questions across geography, time, and civilization. Drag the slider, trust your gut, learn what your
              intuition is worth.
            </Text>
          </View>

          <View style={styles.list}>
            {QUESTIONS.map((q, i) => (
              <View
                key={q.id}
                style={[
                  styles.row,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(255,255,255,0.08)' },
                ]}
              >
                <View style={[styles.rowDot, { backgroundColor: SCENE_DOT_COLOR[q.scene] }]} />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={styles.rowIdx}>
                    {String(i + 1).padStart(2, '0')} · {q.category.toUpperCase()}
                  </Text>
                  <Text style={styles.rowQ} numberOfLines={2}>{q.prompt}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={{ flex: 1, minHeight: 16 }} />

          <View style={{ paddingHorizontal: 24 }}>
            <Pressable
              onPress={() => router.push('/session')}
              style={({ pressed }) => [styles.cta, pressed && { opacity: 0.92 }]}
            >
              <Text style={styles.ctaText}>Begin</Text>
              <Ionicons name="arrow-forward" size={14} color={COLOR.ink} />
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: { color: '#fff', fontSize: 11, letterSpacing: 1.3, fontWeight: '500' },
  dateMeta: { color: 'rgba(255,255,255,0.7)', fontFamily: MONO, fontSize: 11, letterSpacing: 0.4 },
  titleWrap: { paddingHorizontal: 24, paddingTop: 22 },
  title: {
    color: '#fff',
    fontFamily: SERIF,
    fontStyle: 'italic',
    fontSize: 44,
    lineHeight: 52,
    letterSpacing: -1,
    includeFontPadding: false,
  },
  sub: { color: 'rgba(255,255,255,0.75)', fontSize: 13.5, lineHeight: 19, marginTop: 14, maxWidth: 320 },
  list: {
    marginTop: 28,
    marginHorizontal: 18,
    padding: 14,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  rowDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  rowIdx: {
    color: 'rgba(255,255,255,0.55)',
    fontFamily: MONO,
    fontSize: 10,
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  rowQ: { color: '#fff', fontSize: 13.5, lineHeight: 17, fontWeight: '500' },
  cta: {
    height: 58,
    borderRadius: 29,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  ctaText: { color: COLOR.ink, fontSize: 16, fontWeight: '500', letterSpacing: -0.16 },
});
