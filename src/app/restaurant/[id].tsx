import React, { useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  Pressable, Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, router } from 'expo-router';

import { UTRECHT_RESTAURANTS } from '@/constants/restaurants';
import { RESTAURANT_MENUS, type MenuItem } from '@/constants/menus';
import { useCart } from '@/context/cart';

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addItem, getQuantity, totalItems, totalPrice } = useCart();

  const restaurant = UTRECHT_RESTAURANTS.find((r) => r.id === id);
  const menuItems  = RESTAURANT_MENUS[id ?? ''] ?? [];
  const popular    = menuItems.filter((m) => m.popular);
  const rest       = menuItems.filter((m) => !m.popular);

  if (!restaurant) {
    return (
      <View style={styles.errorState}>
        <Text style={styles.errorEmoji}>😕</Text>
        <Text style={styles.errorText}>Restaurant not found</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const handleAdd = useCallback(
    (item: MenuItem) => {
      addItem({
        itemId: item.id,
        name: item.name,
        price: item.price,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
      });
    },
    [addItem, restaurant],
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── Hero ── */}
          <View style={styles.hero}>
            <Image
              source={{ uri: restaurant.image }}
              style={StyleSheet.absoluteFillObject}
              contentFit="cover"
            />
            <View style={styles.heroOverlay} />
            <Pressable style={styles.backArrow} onPress={() => router.back()}>
              <Text style={styles.backArrowText}>←</Text>
            </Pressable>
            <View style={styles.heroInfo}>
              {restaurant.offer ? (
                <View style={styles.offerPill}>
                  <Text style={styles.offerPillText}>🏷️ {restaurant.offer}</Text>
                </View>
              ) : null}
              <Text style={styles.heroName}>{restaurant.name}</Text>
              <Text style={styles.heroCuisine}>{restaurant.cuisine}</Text>
              <View style={styles.heroMeta}>
                <Text style={styles.heroMetaText}>⭐ {restaurant.rating} ({restaurant.reviews})</Text>
                <Text style={styles.heroMetaDot}>·</Text>
                <Text style={styles.heroMetaText}>🕐 {restaurant.time}</Text>
                <Text style={styles.heroMetaDot}>·</Text>
                <Text style={styles.heroMetaText}>📍 {restaurant.distance}</Text>
              </View>
            </View>
          </View>

          {/* ── Popular items ── */}
          {popular.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>⭐ Most Popular</Text>
              {popular.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={() => handleAdd(item)}
                />
              ))}
            </>
          )}

          {/* ── All other items ── */}
          {rest.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>🍽️ Full Menu</Text>
              {rest.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={() => handleAdd(item)}
                />
              ))}
            </>
          )}

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* ── Cart bar (shows when items added) ── */}
        {totalItems > 0 && (
          <Pressable
            style={styles.cartBar}
            onPress={() => router.push('/cart' as any)}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{totalItems}</Text>
            </View>
            <Text style={styles.cartBarText}>View Cart</Text>
            <Text style={styles.cartBarPrice}>€{totalPrice.toFixed(2)}</Text>
          </Pressable>
        )}
      </View>
    </>
  );
}

// ─── MenuCard ─────────────────────────────────────────────────────────────────

function MenuCard({
  item,
  quantity,
  onAdd,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
}) {
  return (
    <View style={styles.menuCard}>
      <Image source={{ uri: item.image }} style={styles.menuImage} contentFit="cover" />
      <View style={styles.menuBody}>
        <Text style={styles.menuName}>{item.name}</Text>
        <Text style={styles.menuDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.menuFooter}>
          <Text style={styles.menuPrice}>€{item.price.toFixed(2)}</Text>
          {quantity > 0 ? (
            <View style={styles.qtyBadge}>
              <Text style={styles.qtyText}>{quantity} in cart</Text>
            </View>
          ) : null}
          <Pressable
            style={({ pressed }) => [styles.addBtn, pressed && styles.addBtnPressed]}
            onPress={onAdd}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },

  errorState: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  errorEmoji: { fontSize: 48 },
  errorText: { fontSize: 18, fontWeight: '700', color: '#333' },
  backBtn: { backgroundColor: '#1a1a2e', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  backBtnText: { color: '#fff', fontWeight: '700' },

  hero: { height: 280, justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  backArrow: {
    position: 'absolute', top: 54, left: 20,
    backgroundColor: 'rgba(0,0,0,0.4)', width: 40, height: 40,
    borderRadius: 20, justifyContent: 'center', alignItems: 'center',
  },
  backArrowText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  heroInfo: { padding: 20, paddingBottom: 24 },
  offerPill: {
    backgroundColor: '#e94560', alignSelf: 'flex-start',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 8,
  },
  offerPillText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  heroName: { color: '#fff', fontSize: 26, fontWeight: '900', marginBottom: 4 },
  heroCuisine: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 8 },
  heroMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroMetaText: { color: 'rgba(255,255,255,0.85)', fontSize: 13 },
  heroMetaDot: { color: 'rgba(255,255,255,0.4)', fontSize: 13 },

  sectionTitle: {
    fontSize: 17, fontWeight: '800', color: '#1a1a2e',
    paddingHorizontal: 20, marginTop: 24, marginBottom: 12,
  },

  menuCard: {
    backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 12,
    borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  menuImage: { width: '100%', height: 150 },
  menuBody: { padding: 14, gap: 4 },
  menuName: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  menuDesc: { fontSize: 13, color: '#888', lineHeight: 19 },
  menuFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  menuPrice: { fontSize: 16, fontWeight: '800', color: '#1a1a2e', flex: 1 },
  qtyBadge: {
    backgroundColor: '#FFE66D', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
  },
  qtyText: { fontSize: 11, fontWeight: '700', color: '#1a1a2e' },
  addBtn: {
    backgroundColor: '#e94560', paddingHorizontal: 18,
    paddingVertical: 8, borderRadius: 12,
  },
  addBtnPressed: { opacity: 0.8, transform: [{ scale: 0.97 }] },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  cartBar: {
    position: 'absolute', bottom: 20, left: 20, right: 20,
    backgroundColor: '#1a1a2e', borderRadius: 20,
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 18, paddingHorizontal: 20,
    gap: 12, boxShadow: '0 4px 20px rgba(26,26,46,0.4)',
  },
  cartBadge: {
    backgroundColor: '#e94560', width: 26, height: 26,
    borderRadius: 13, justifyContent: 'center', alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  cartBarText: { color: '#fff', fontSize: 16, fontWeight: '700', flex: 1 },
  cartBarPrice: { color: '#FFE66D', fontSize: 16, fontWeight: '800' },
});
