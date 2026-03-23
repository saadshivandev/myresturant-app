import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Stack, router } from 'expo-router';

const PERKS = [
  { emoji: '🚗', title: 'Free Delivery', desc: 'On every order, every day' },
  { emoji: '🏷️', title: 'Exclusive Deals', desc: 'Up to 50% off at top spots' },
  { emoji: '⚡', title: 'Priority Queue', desc: 'Skip the wait, order first' },
  { emoji: '⭐', title: 'Elite Support', desc: '24/7 dedicated customer care' },
];

const FEATURED = [
  {
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=400',
    name: "Mama's Soul Food",
    rating: '4.8', time: '15-25 min',
  },
  {
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=400',
    name: 'Pasta La Vista',
    rating: '4.6', time: '25-35 min',
  },
  {
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=400',
    name: 'The Crispy Shack',
    rating: '4.5', time: '20-30 min',
  },
];

export default function PromoScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ presentation: 'modal', headerShown: false }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&q=80&w=800' }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.locationPill}>
              <Text style={{ fontSize: 12 }}>📍</Text>
              <Text style={styles.locationText}>Brooklyn, NY</Text>
            </View>
            <View style={styles.shieldBubble}>
              <Text style={{ fontSize: 52 }}>🛡️</Text>
            </View>
            <Text style={styles.heroTitle}>You're now a{'\n'}Bite+ Elite member!</Text>
            <Text style={styles.heroSub}>
              Zero delivery fees on every order and exclusive member-only deals. Your savings start now.
            </Text>
          </View>
        </View>

        {/* Perks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Benefits</Text>
          <View style={styles.perksGrid}>
            {PERKS.map((p, i) => (
              <View key={i} style={styles.perkCard}>
                <Text style={styles.perkEmoji}>{p.emoji}</Text>
                <Text style={styles.perkTitle}>{p.title}</Text>
                <Text style={styles.perkDesc}>{p.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Featured Elite Restaurants */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Elite Exclusive Spots</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {FEATURED.map((r, i) => (
              <View key={i} style={styles.featuredCard}>
                <Image source={{ uri: r.image }} style={styles.featuredImage} contentFit="cover" />
                <View style={styles.eliteBadge}><Text style={styles.eliteBadgeText}>⚡ Elite</Text></View>
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredName}>{r.name}</Text>
                  <Text style={styles.featuredMeta}>⭐ {r.rating} • 🕐 {r.time}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Savings */}
        <View style={styles.savingsBanner}>
          <Text style={styles.savingsText}>💚 You're saving an average of</Text>
          <Text style={styles.savingsAmount}>$15 / month</Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <Pressable style={styles.ctaButton} onPress={() => router.back()}>
          <Text style={styles.ctaText}>Start Browsing →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  hero: { height: 400, justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(26,26,46,0.72)' },
  heroContent: { padding: 28, paddingBottom: 36, alignItems: 'center' },
  locationPill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, alignSelf: 'flex-start', marginBottom: 24,
  },
  locationText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  shieldBubble: {
    width: 100, height: 100, backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 28, justifyContent: 'center', alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: { color: '#fff', fontSize: 28, fontWeight: '900', textAlign: 'center', lineHeight: 34, marginBottom: 12 },
  heroSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, textAlign: 'center', lineHeight: 21 },
  section: { paddingHorizontal: 20, marginTop: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a2e', marginBottom: 14 },
  perksGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  perkCard: {
    width: '47%', backgroundColor: '#fff', borderRadius: 18,
    padding: 16, gap: 6,
    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  },
  perkEmoji: { fontSize: 26 },
  perkTitle: { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  perkDesc: { fontSize: 12, color: '#888', lineHeight: 17 },
  featuredCard: {
    width: 200, marginRight: 14, borderRadius: 18, backgroundColor: '#fff',
    overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
  },
  featuredImage: { width: '100%', height: 130 },
  eliteBadge: { backgroundColor: '#FFE66D', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, position: 'absolute', top: 10, right: 10 },
  eliteBadgeText: { fontSize: 11, fontWeight: '800', color: '#1a1a2e' },
  featuredInfo: { padding: 12, gap: 4 },
  featuredName: { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  featuredMeta: { fontSize: 12, color: '#888' },
  savingsBanner: {
    backgroundColor: '#1a1a2e', marginHorizontal: 20, marginTop: 24,
    borderRadius: 20, padding: 22, alignItems: 'center', gap: 6,
  },
  savingsText: { color: 'rgba(255,255,255,0.7)', fontSize: 14 },
  savingsAmount: { color: '#FFE66D', fontSize: 32, fontWeight: '900' },
  ctaContainer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 20, paddingBottom: 40, backgroundColor: 'rgba(255,255,255,0.95)',
  },
  ctaButton: {
    backgroundColor: '#e94560', paddingVertical: 18, borderRadius: 18, alignItems: 'center',
  },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
