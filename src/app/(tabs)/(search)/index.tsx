import React, { useState, useCallback, useEffect } from 'react';
import {
  View, Text, ScrollView, TextInput,
  StyleSheet, Pressable, Alert, Linking,
} from 'react-native';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';

import {
  UTRECHT_RESTAURANTS,
  type Restaurant,
  type CategoryKey,
} from '@/constants/restaurants';

// Filter chips — first entry is "All", the rest match CategoryKey values
type FilterChip = { key: CategoryKey | 'all'; label: string };

const FILTER_CHIPS: FilterChip[] = [
  { key: 'all',     label: 'All'           },
  { key: 'pizza',   label: '🍕 Pizza'      },
  { key: 'sushi',   label: '🍣 Sushi'      },
  { key: 'burgers', label: '🍔 Burgers'    },
  { key: 'mexican', label: '🌮 Mexican'    },
  { key: 'noodles', label: '🍜 Noodles'    },
  { key: 'healthy', label: '🥗 Healthy'    },
];

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function SearchScreen() {
  const { category: categoryParam } = useLocalSearchParams<{ category?: CategoryKey }>();

  const [query, setQuery]               = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryKey | 'all'>(
    categoryParam ?? 'all',
  );

  // Sync when navigating here from a category chip on Home
  useEffect(() => {
    if (categoryParam) setActiveCategory(categoryParam);
  }, [categoryParam]);

  const filtered = UTRECHT_RESTAURANTS.filter((r) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q);

    const matchesCategory =
      activeCategory === 'all' || r.categories.includes(activeCategory as CategoryKey);

    return matchesQuery && matchesCategory;
  });

  const openMaps = useCallback((restaurant: Restaurant) => {
    Linking.openURL(restaurant.mapsUrl).catch(() =>
      Alert.alert('Error', 'Could not open Maps.'),
    );
  }, []);

  const clearAll = useCallback(() => {
    setQuery('');
    setActiveCategory('all');
  }, []);

  const activeLabel = FILTER_CHIPS.find((f) => f.key === activeCategory)?.label ?? 'All';

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search restaurants in Utrecht…"
              placeholderTextColor="#999"
              returnKeyType="search"
              clearButtonMode="while-editing"
              autoCorrect={false}
            />
            {query.length > 0 ? (
              <Pressable onPress={() => setQuery('')} hitSlop={8}>
                <Text style={styles.clearBtn}>✕</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        {/* ── Category filter chips ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterContent}>
          {FILTER_CHIPS.map((chip) => (
            <Pressable
              key={chip.key}
              style={[
                styles.filterChip,
                activeCategory === chip.key && styles.filterChipActive,
              ]}
              onPress={() => setActiveCategory(chip.key)}
              accessibilityRole="button"
              accessibilityLabel={`Filter by ${chip.label}`}>
              <Text
                style={
                  activeCategory === chip.key
                    ? styles.filterTextActive
                    : styles.filterText
                }>
                {chip.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ── Results ── */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.results}>
          <Text style={styles.resultCount}>
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'all' ? ` for ${activeLabel}` : ' in Utrecht'}
          </Text>

          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🍽️</Text>
              <Text style={styles.emptyTitle}>No restaurants found</Text>
              <Text style={styles.emptySub}>Try a different search or category</Text>
              <Pressable style={styles.resetBtn} onPress={clearAll}>
                <Text style={styles.resetText}>Clear filters</Text>
              </Pressable>
            </View>
          ) : (
            filtered.map((r) => (
              <SearchCard key={r.id} restaurant={r} onPress={() => openMaps(r)} />
            ))
          )}

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
    </>
  );
}

// ─── SearchCard ───────────────────────────────────────────────────────────────

function SearchCard({
  restaurant: r,
  onPress,
}: {
  restaurant: Restaurant;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button">
      <Image source={{ uri: r.image }} style={styles.cardImage} contentFit="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{r.name}</Text>
        <Text style={styles.cardCuisine}>{r.cuisine}</Text>
        <Text style={styles.cardMeta}>⭐ {r.rating} ({r.reviews}) • 🕐 {r.time}</Text>
        <View style={styles.tagsRow}>
          {r.offer ? (
            <View style={styles.tag}><Text style={styles.tagDeal}>🏷️ {r.offer}</Text></View>
          ) : null}
          <View style={styles.tag}>
            <Text style={styles.tagDist}>📍 {r.distance}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },

  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: 62,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, gap: 10,
  },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, fontSize: 15, color: '#1a1a2e' },
  clearBtn: { fontSize: 14, color: '#aaa', padding: 4 },

  filterRow: {
    flexGrow: 0,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 7,
    borderRadius: 20, backgroundColor: '#f0f0f5',
  },
  filterChipActive: { backgroundColor: '#1a1a2e' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#555' },
  filterTextActive: { fontSize: 13, fontWeight: '600', color: '#fff' },

  results: { flex: 1 },
  resultCount: {
    fontSize: 13, fontWeight: '600', color: '#888',
    paddingHorizontal: 20, marginTop: 16, marginBottom: 10,
  },

  empty: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyEmoji: { fontSize: 52 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  emptySub: { fontSize: 13, color: '#888' },
  resetBtn: {
    marginTop: 6, backgroundColor: '#e94560',
    paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20,
  },
  resetText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  card: {
    flexDirection: 'row', backgroundColor: '#fff',
    marginHorizontal: 20, marginBottom: 12,
    borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  cardPressed: { opacity: 0.85 },
  cardImage: { width: 90, height: 100 },
  cardBody: { flex: 1, padding: 14, gap: 3, justifyContent: 'center' },
  cardName: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  cardCuisine: { fontSize: 12, color: '#888' },
  cardMeta: { fontSize: 12, color: '#555' },
  tagsRow: { flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap' },
  tag: { flexDirection: 'row', alignItems: 'center' },
  tagDeal: { fontSize: 11, fontWeight: '700', color: '#0a84ff' },
  tagDist: { fontSize: 11, fontWeight: '600', color: '#34c759' },
});
