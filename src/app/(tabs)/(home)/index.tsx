import React, { useCallback } from 'react';
import {
  View, Text, ScrollView, TextInput,
  StyleSheet, Pressable, Linking, Alert,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Image } from 'expo-image';
import * as Location from 'expo-location';

import { UTRECHT_RESTAURANTS, type Restaurant, type CategoryKey } from '@/constants/restaurants';
import { useCart } from '@/context/cart';

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const { totalItems, totalPrice } = useCart();
  const handleNearMe = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Location needed',
        'Enable location so we can find restaurants near you.',
        [{ text: 'OK' }],
      );
      return;
    }
    // Navigate to the pickup tab which shows the map
    router.push('/(tabs)/(pickup)' as any);
  }, []);

  const openMaps = useCallback((url: string) => {
    Linking.openURL(url).catch(() =>
      Alert.alert('Could not open Maps', 'Please try again.'),
    );
  }, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        style={styles.container}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <View style={styles.heroBanner}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&q=80&w=800' }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            accessible
            accessibilityLabel="Utrecht city canal"
          />
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.locationRow}>
              <Text style={styles.locationPin}>📍</Text>
              <Text style={styles.locationText}>Utrecht, Netherlands</Text>
              <Pressable style={styles.nearMeBtn} onPress={handleNearMe}>
                <Text style={styles.nearMeText}>Near Me</Text>
              </Pressable>
            </View>
            <Text style={styles.heroTitle}>What are you{'\n'}craving today?</Text>
          </View>
        </View>

        {/* ── Search ── */}
        <View style={styles.searchWrapper}>
          <Pressable
            style={styles.searchBar}
            onPress={() => router.push('/(tabs)/(search)' as any)}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="Search restaurants in Utrecht…"
              placeholderTextColor="#999"
              style={styles.searchInput}
              returnKeyType="search"
              onFocus={() => router.push('/(tabs)/(search)' as any)}
            />
          </Pressable>
        </View>

        {/* ── Elite Banner ── */}
        <Pressable onPress={() => router.push('/promo' as any)} style={styles.eliteBanner}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&q=80&w=600' }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
          <View style={styles.eliteOverlay} />
          <View style={styles.eliteContent}>
            <Text style={styles.eliteBadge}>⚡ BITE+ ELITE</Text>
            <Text style={styles.eliteTitle}>Unlimited free delivery!</Text>
            <Text style={styles.eliteSub}>50% off your first 3 orders →</Text>
          </View>
        </Pressable>

        {/* ── Categories ── */}
        <Text style={styles.sectionTitle}>Browse by Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {CATEGORIES.map((c) => (
            <CategoryChip
              key={c.key}
              categoryKey={c.key}
              emoji={c.emoji}
              label={c.label}
              color={c.color}
            />
          ))}
        </ScrollView>

        {/* ── Popular ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Popular in Utrecht</Text>
          <Pressable onPress={() => router.push('/(tabs)/(search)' as any)}>
            <Text style={styles.viewAll}>View All</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {UTRECHT_RESTAURANTS.slice(0, 4).map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </ScrollView>

        {/* ── Near You ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📍 Near You</Text>
          <Pressable onPress={() => router.push('/(tabs)/(pickup)' as any)}>
            <Text style={styles.viewAll}>See Map</Text>
          </Pressable>
        </View>
        {UTRECHT_RESTAURANTS.map((r) => (
          <NearbyCard key={r.id} restaurant={r} />
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Floating Cart ── */}
      {totalItems > 0 && (
        <Pressable style={styles.cartBar} onPress={() => router.push('/cart' as any)}>
          <View style={styles.cartLeft}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{totalItems}</Text>
            </View>
            <Text style={styles.cartText}>View Order</Text>
          </View>
          <Text style={styles.cartPrice}>€{totalPrice.toFixed(2)}</Text>
        </Pressable>
      )}
    </>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const CATEGORIES: { key: CategoryKey; emoji: string; label: string; color: string }[] = [
  { key: 'pizza',   emoji: '🍕', label: 'Pizza',   color: '#FF6B6B' },
  { key: 'sushi',   emoji: '🍣', label: 'Sushi',   color: '#4ECDC4' },
  { key: 'burgers', emoji: '🍔', label: 'Burgers', color: '#FFE66D' },
  { key: 'mexican', emoji: '🌮', label: 'Mexican', color: '#FF8B94' },
  { key: 'noodles', emoji: '🍜', label: 'Noodles', color: '#A8E6CF' },
  { key: 'healthy', emoji: '🥗', label: 'Healthy', color: '#88D8B0' },
];

function CategoryChip({
  categoryKey, emoji, label, color,
}: { categoryKey: CategoryKey; emoji: string; label: string; color: string }) {
  const handlePress = useCallback(() => {
    router.push(`/(tabs)/(search)?category=${categoryKey}` as any);
  }, [categoryKey]);

  return (
    <Pressable
      style={({ pressed }) => [styles.chip, { backgroundColor: color + '28' }, pressed && styles.chipPressed]}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${label}`}>
      <Text style={styles.chipEmoji}>{emoji}</Text>
      <Text style={styles.chipLabel}>{label}</Text>
    </Pressable>
  );
}

function RestaurantCard({ restaurant: r }: { restaurant: Restaurant }) {
  return (
    <Pressable
      style={styles.restaurantCard}
      onPress={() => router.push(`/restaurant/${r.id}` as any)}>
      <Image source={{ uri: r.image }} style={styles.restaurantImage} contentFit="cover" />
      {r.offer ? (
        <View style={styles.offerBadge}><Text style={styles.offerText}>{r.offer}</Text></View>
      ) : null}
      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName}>{r.name}</Text>
        <Text style={styles.restaurantCuisine}>{r.cuisine}</Text>
        <Text style={styles.restaurantMeta}>⭐ {r.rating} ({r.reviews}) • 🕐 {r.time}</Text>
      </View>
    </Pressable>
  );
}

function NearbyCard({ restaurant: r }: { restaurant: Restaurant }) {
  return (
    <Pressable
      style={styles.nearbyCard}
      onPress={() => router.push(`/restaurant/${r.id}` as any)}>
      <Image source={{ uri: r.image }} style={styles.nearbyImage} contentFit="cover" />
      <View style={styles.nearbyInfo}>
        <Text style={styles.nearbyName}>{r.name}</Text>
        <Text style={styles.nearbyCuisine}>{r.cuisine} • {r.distance}</Text>
        <Text style={styles.nearbyMeta}>⭐ {r.rating} • 🕐 {r.time}</Text>
      </View>
      <Text style={styles.nearbyArrow}>›</Text>
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },

  heroBanner: { height: 270, justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.45)' },
  heroContent: { padding: 24, paddingBottom: 28 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  locationPin: { fontSize: 14 },
  locationText: { color: '#fff', fontSize: 14, fontWeight: '600', opacity: 0.9, flex: 1 },
  nearMeBtn: {
    backgroundColor: '#e94560', paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 14,
  },
  nearMeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  heroTitle: { color: '#fff', fontSize: 30, fontWeight: '800', lineHeight: 36 },

  searchWrapper: { paddingHorizontal: 20, marginTop: -22 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14,
    gap: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
  },
  searchIcon: { fontSize: 18 },
  searchInput: { flex: 1, fontSize: 15, color: '#1a1a2e' },

  eliteBanner: {
    height: 110, marginHorizontal: 20, marginTop: 20,
    borderRadius: 20, overflow: 'hidden', justifyContent: 'flex-end',
  },
  eliteOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(26,26,46,0.7)' },
  eliteContent: { padding: 16 },
  eliteBadge: { color: '#FFE66D', fontSize: 11, fontWeight: '800', letterSpacing: 1, marginBottom: 4 },
  eliteTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  eliteSub: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },

  categoriesScroll: { paddingHorizontal: 20, marginTop: 8, marginBottom: 4 },
  chip: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, marginRight: 10, gap: 4 },
  chipPressed: { opacity: 0.7, transform: [{ scale: 0.96 as number }] },
  chipEmoji: { fontSize: 22 },
  chipLabel: { fontSize: 12, fontWeight: '600', color: '#1a1a2e' },

  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, marginTop: 24, marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a2e', paddingHorizontal: 20, marginTop: 24, marginBottom: 14 },
  viewAll: { fontSize: 14, fontWeight: '600', color: '#e94560' },

  horizontalScroll: { paddingHorizontal: 20 },
  restaurantCard: {
    width: 220, marginRight: 16, borderRadius: 20, backgroundColor: '#fff',
    overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  },
  restaurantImage: { width: '100%', height: 140 },
  offerBadge: {
    backgroundColor: '#e94560', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 8, position: 'absolute', top: 12, left: 12,
  },
  offerText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  restaurantInfo: { padding: 14, gap: 3 },
  restaurantName: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  restaurantCuisine: { fontSize: 12, color: '#888' },
  restaurantMeta: { fontSize: 12, color: '#555', marginTop: 4 },

  nearbyCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    marginHorizontal: 20, marginBottom: 12, borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  nearbyImage: { width: 80, height: 80 },
  nearbyInfo: { flex: 1, padding: 14, gap: 3 },
  nearbyName: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  nearbyCuisine: { fontSize: 12, color: '#888' },
  nearbyMeta: { fontSize: 12, color: '#555', marginTop: 2 },
  nearbyArrow: { fontSize: 24, color: '#ccc', paddingRight: 16 },

  cartBar: {
    position: 'absolute', bottom: 20, left: 20, right: 20,
    backgroundColor: '#1a1a2e', borderRadius: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 18, boxShadow: '0 4px 20px rgba(26,26,46,0.3)',
  },
  cartLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cartBadge: {
    backgroundColor: '#e94560', width: 24, height: 24,
    borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  cartText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cartPrice: { color: '#FFE66D', fontSize: 16, fontWeight: '800' },
});
