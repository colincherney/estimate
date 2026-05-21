import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SceneSpace } from '@/components/estimate';
import { COLOR, SERIF } from '@/constants/estimate';

export default function WelcomeScreen() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: '#050416' }}>
      <SceneSpace />
      <LinearGradient
        colors={['rgba(0,0,0,0.10)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.55)']}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View style={{ flex: 1 }} />
        <View style={styles.body}>
          <Text style={styles.title}>How well do{'\n'}you know{'\n'}the world?</Text>
          <Text style={styles.sub}>
            A daily game of intuition. No trivia, no memorising — just your sense of how big, how far, how many.
          </Text>
        </View>

        <View style={styles.dots}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={[styles.dot, i === 0 && styles.dotActive]} />
          ))}
        </View>

        <View style={{ paddingHorizontal: 24, paddingBottom: 32 }}>
          <Pressable
            onPress={() => router.replace('/(tabs)')}
            style={({ pressed }) => [styles.cta, pressed && { opacity: 0.92 }]}
          >
            <Text style={styles.ctaText}>Begin</Text>
            <Ionicons name="arrow-forward" size={16} color={COLOR.ink} />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { paddingHorizontal: 28, paddingBottom: 24 },
  title: {
    color: '#fff',
    fontFamily: SERIF,
    fontStyle: 'italic',
    fontSize: 46,
    lineHeight: 54,
    letterSpacing: -1,
    marginBottom: 16,
    includeFontPadding: false,
  },
  sub: { color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 22, maxWidth: 300 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 28 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.35)' },
  dotActive: { width: 18, backgroundColor: 'rgba(255,255,255,0.9)' },
  cta: {
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  ctaText: { color: COLOR.ink, fontSize: 16.5, fontWeight: '500', letterSpacing: -0.16 },
});
