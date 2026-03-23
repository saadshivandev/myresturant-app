import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  Pressable, Alert, Linking, useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import * as Location from 'expo-location';
import { Stack } from 'expo-router';

import { UTRECHT_RESTAURANTS, type Restaurant } from '@/constants/restaurants';

// Utrecht center coordinates
const LAT = 52.0907;
const LON = 5.1214;

// Utrecht city canal photo — verified working Unsplash photo
const UTRECHT_MAP_IMAGE =
  'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&q=80&w=900';

const GOOGLE_MAPS_UTRECHT = `https://www.google.com/maps/search/restaurants/@${LAT},${LON},14z`;

type FilterKey = 'all' | 'closest' | 'fastest' | 'deals';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all',     label: 'All'        },
  { key: 'closest', label: '📍 Closest' },
  { key: 'fastest', label: '⚡ Fastest' },
  { key: 'deals',   label: '🏷️ Deals'  },
];

function applyFilter(restaurants: Restaurant[], filter: FilterKey): Restaurant[] {
  switch (filter) {
    case 'closest':
      return [...restaurants].sort(
        (a, b) => parseFloat(a.distance) - parseFloat(b.distance),
      );
    case 'fastest':
      return [...restaurants].sort(
        (a, b) => parseInt(a.time, 10) - parseInt(b.time, 10),
      );
    case 'deals':
      return restaurants.filter((r) => Boolean(r.offer));
    default:
      return restaurants;
  }
}

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function PickupScreen() {
  const { width } = useWindowDimensions();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered = applyFilter(UTRECHT_RESTAURANTS, activeFilter);

  const handleNearMe = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Location needed',
        'Enable location access in Settings to use Near Me.',
        [{ text: 'OK' }],
      );
      return;
    }
    setActiveFilter('closest');
    Alert.alert('📍 Near Me', 'Showing closest pickup spots in Utrecht.');
  }, []);

  const openRestaurantOnMaps = useCallback((restaurant: Restaurant) => {
    Linking.openURL(restaurant.mapsUrl).catch(() =>
      Alert.alert('Error', 'Could not open Maps.'),
    );
  }, []);

  const openUtrechtOnMaps = useCallback(() => {
    Linking.openURL(GOOGLE_MAPS_UTRECHT).catch(() =>
      Alert.alert('Error', 'Could not open Maps.'),
    );
  }, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>🛍️ Pickup</Text>
            <Text style={styles.headerSub}>Order online, collect in Utrecht</Text>
          </View>
          <Pressable style={styles.nearMeBtn} onPress={handleNearMe}>
            <Text style={styles.nearMeText}>📍 Near Me</Text>
          </Pressable>
        </View>

        {/* ── Map preview ── */}
        <Pressable style={[styles.mapContainer, { width }]} onPress={openUtrechtOnMaps}>
          <Image
            source={{ uri: UTRECHT_MAP_IMAGE }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            accessible
            accessibilityLabel="Utrecht city center — tap to open in Google Maps"
          />
          {/* Gradient overlay */}
          <View style={styles.mapOverlay} />
          {/* Restaurant name pills */}
          <View style={styles.mapPinsRow}>
            {UTRECHT_RESTAURANTS.slice(0, 3).map((r) => (
              <View key={r.id} style={styles.mapPin}>
                <Text style={styles.mapPinText}>📍 {r.name}</Text>
              </View>
            ))}
          </View>
          {/* Bottom bar */}
          <View style={styles.mapBottomRow}>
            <Text style={styles.mapCity}>📍 Utrecht, Netherlands</Text>
            <View style={styles.openMapsBubble}>
              <Text style={styles.openMapsText}>🗺️ Open in Google Maps</Text>
            </View>
          </View>
        </Pressable>

        {/* ── Filters ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterContent}>
          {FILTERS.map((f) => (
            <Pressable
              key={f.key}
              style={[
                styles.filterChip,
                activeFilter === f.key && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(f.key)}>
              <Text
                style={
                  activeFilter === f.key
                    ? styles.filterTextActive
                    : styles.filterText
                }>
                {f.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ── Pickup list ── */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.listLabel}>
            {filtered.length} spot{filtered.length !== 1 ? 's' : ''} available
          </Text>
          {filtered.map((r) => (
            <PickupCard
              key={r.id}
              restaurant={r}
              onPress={() => openRestaurantOnMaps(r)}
            />
          ))}
          <View style={{ height: 120 }} />
        </ScrollView>
      </View>
    </>
  );
}

// ─── PickupCard ───────────────────────────────────────────────────────────────

function PickupCard({
  restaurant: r,
  onPress,
}: {
  restaurant: Restaurant;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.card} onPress={onPress} accessibilityRole="button">
      <Image source={{ uri: r.image }} style={styles.cardImage} contentFit="cover" />
      <View style={styles.cardBody}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardName} numberOfLines={1}>{r.name}</Text>
          {r.offer ? (
            <View style={styles.offerBadge}>
              <Text style={styles.offerText}>{r.offer}</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.cardCuisine}>{r.cuisine}</Text>
        <Text style={styles.cardAddress}>📍 {r.address}</Text>
        <Text style={styles.cardMeta}>🕐 {r.time} · {r.distance} away</Text>
      </View>
      <Text style={styles.cardArrow}>›</Text>
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 62,
    paddingBottom: 16,
    backgroundColor: '#1a1a2e',
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 3 },
  nearMeBtn: {
    backgroundColor: '#e94560',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  nearMeText: { color: '#fff', fontSize: 13, fontWeight: '700' },

  // Map
  mapContainer: { height: 220, justifyContent: 'flex-end', backgroundColor: '#1a1a2e', overflow: 'hidden' },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  mapPinsRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  mapPin: {
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  mapPinText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  mapBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  mapCity: { color: '#fff', fontSize: 13, fontWeight: '700', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3 },
  openMapsBubble: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  openMapsText: { fontSize: 12, fontWeight: '700', color: '#1a1a2e' },

  // Filters
  filterRow: {
    flexGrow: 0,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#f0f0f5',
  },
  filterChipActive: { backgroundColor: '#1a1a2e' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#555' },
  filterTextActive: { fontSize: 13, fontWeight: '600', color: '#fff' },

  listLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888',
    paddingHorizontal: 20,
    marginTop: 14,
    marginBottom: 10,
  },

  // Cards
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 18,
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  cardImage: { width: 90, height: 90 },
  cardBody: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, gap: 2 },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardName: { fontSize: 14, fontWeight: '700', color: '#1a1a2e', flex: 1 },
  offerBadge: {
    backgroundColor: '#e94560',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  offerText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  cardCuisine: { fontSize: 12, color: '#888' },
  cardAddress: { fontSize: 11, color: '#aaa', marginTop: 2 },
  cardMeta: { fontSize: 12, color: '#555', marginTop: 2 },
  cardArrow: { fontSize: 22, color: '#ccc', paddingRight: 14 },
});
