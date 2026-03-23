import React, { useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  Pressable, Alert,
} from 'react-native';
import { Stack, router } from 'expo-router';

import { useCart, type CartItem } from '@/context/cart';

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function CartScreen() {
  const {
    items, restaurantId, totalItems, totalPrice,
    incrementItem, decrementItem, removeItem, clearCart,
  } = useCart();

  const restaurantName = items[0]?.restaurantName ?? '';

  const handleCheckout = useCallback(() => {
    Alert.alert(
      '🎉 Order Placed!',
      `Your order from ${restaurantName} has been placed.\n\nEstimated delivery: 25–35 min`,
      [
        {
          text: 'Track Order',
          onPress: () => {
            clearCart();
            router.push('/(tabs)/(activity)' as any);
          },
        },
      ],
    );
  }, [restaurantName, clearCart]);

  const handleClear = useCallback(() => {
    Alert.alert('Clear cart?', 'This will remove all items.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  }, [clearCart]);

  const deliveryFee = totalPrice >= 20 ? 0 : 2.99;
  const serviceFee  = parseFloat((totalPrice * 0.05).toFixed(2));
  const grandTotal  = parseFloat((totalPrice + deliveryFee + serviceFee).toFixed(2));

  if (items.length === 0) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySub}>Add items from a restaurant to get started</Text>
          <Pressable
            style={styles.browseBtn}
            onPress={() => router.push('/(tabs)/(home)' as any)}>
            <Text style={styles.browseBtnText}>Browse Restaurants</Text>
          </Pressable>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>←</Text>
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Your Cart</Text>
            <Text style={styles.headerSub}>From {restaurantName}</Text>
          </View>
          <Pressable onPress={handleClear}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── Cart items ── */}
          <View style={styles.itemsSection}>
            {items.map((item) => (
              <CartRow
                key={item.itemId}
                item={item}
                onIncrement={() => incrementItem(item.itemId)}
                onDecrement={() => decrementItem(item.itemId)}
                onRemove={() => removeItem(item.itemId)}
              />
            ))}
          </View>

          {/* ── Delivery note ── */}
          {deliveryFee === 0 ? (
            <View style={styles.freeDeliveryBanner}>
              <Text style={styles.freeDeliveryText}>🎉 You qualify for FREE delivery!</Text>
            </View>
          ) : (
            <View style={styles.deliveryNote}>
              <Text style={styles.deliveryNoteText}>
                Add €{(20 - totalPrice).toFixed(2)} more for free delivery
              </Text>
            </View>
          )}

          {/* ── Order summary ── */}
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <SummaryRow label={`Subtotal (${totalItems} item${totalItems !== 1 ? 's' : ''})`} value={`€${totalPrice.toFixed(2)}`} />
            <SummaryRow label="Delivery fee" value={deliveryFee === 0 ? 'Free 🎉' : `€${deliveryFee.toFixed(2)}`} highlight={deliveryFee === 0} />
            <SummaryRow label="Service fee (5%)" value={`€${serviceFee.toFixed(2)}`} />
            <View style={styles.summaryDivider} />
            <SummaryRow label="Total" value={`€${grandTotal.toFixed(2)}`} bold />
          </View>

          {/* ── Delivery address ── */}
          <View style={styles.addressCard}>
            <Text style={styles.addressLabel}>📍 Delivery address</Text>
            <Text style={styles.addressValue}>Utrecht, Netherlands</Text>
            <Pressable>
              <Text style={styles.changeAddress}>Change →</Text>
            </Pressable>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* ── Checkout button ── */}
        <View style={styles.checkoutWrapper}>
          <Pressable
            style={({ pressed }) => [styles.checkoutBtn, pressed && styles.checkoutPressed]}
            onPress={handleCheckout}>
            <Text style={styles.checkoutText}>Place Order · €{grandTotal.toFixed(2)}</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}

// ─── CartRow ──────────────────────────────────────────────────────────────────

function CartRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}) {
  return (
    <View style={styles.cartRow}>
      <View style={styles.cartRowInfo}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemPrice}>€{(item.price * item.quantity).toFixed(2)}</Text>
      </View>
      <View style={styles.qtyControl}>
        <Pressable style={styles.qtyBtn} onPress={onDecrement}>
          <Text style={styles.qtyBtnText}>−</Text>
        </Pressable>
        <Text style={styles.qtyNum}>{item.quantity}</Text>
        <Pressable style={[styles.qtyBtn, styles.qtyBtnPlus]} onPress={onIncrement}>
          <Text style={[styles.qtyBtnText, { color: '#fff' }]}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

function SummaryRow({
  label, value, bold, highlight,
}: {
  label: string; value: string; bold?: boolean; highlight?: boolean;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, bold && styles.summaryBold]}>{label}</Text>
      <Text style={[styles.summaryValue, bold && styles.summaryBold, highlight && styles.summaryHighlight]}>
        {value}
      </Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },

  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 14, padding: 40 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#1a1a2e' },
  emptySub: { fontSize: 14, color: '#888', textAlign: 'center' },
  browseBtn: { backgroundColor: '#e94560', paddingHorizontal: 28, paddingVertical: 14, borderRadius: 16, marginTop: 8 },
  browseBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16,
    backgroundColor: '#1a1a2e',
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)', width: 38, height: 38,
    borderRadius: 19, justifyContent: 'center', alignItems: 'center',
  },
  backBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#fff', textAlign: 'center' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.6)', textAlign: 'center' },
  clearText: { color: '#e94560', fontWeight: '700', fontSize: 14 },

  itemsSection: {
    backgroundColor: '#fff', marginHorizontal: 20, marginTop: 20,
    borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  },
  cartRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#f5f5f5',
  },
  cartRowInfo: { flex: 1, gap: 3 },
  cartItemName: { fontSize: 14, fontWeight: '600', color: '#1a1a2e' },
  cartItemPrice: { fontSize: 13, fontWeight: '700', color: '#e94560' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 10,
    backgroundColor: '#f0f0f5', justifyContent: 'center', alignItems: 'center',
  },
  qtyBtnPlus: { backgroundColor: '#1a1a2e' },
  qtyBtnText: { fontSize: 18, fontWeight: '700', color: '#1a1a2e', lineHeight: 22 },
  qtyNum: { fontSize: 16, fontWeight: '800', color: '#1a1a2e', minWidth: 20, textAlign: 'center' },

  freeDeliveryBanner: {
    backgroundColor: '#34c759', marginHorizontal: 20, marginTop: 12,
    padding: 12, borderRadius: 14, alignItems: 'center',
  },
  freeDeliveryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  deliveryNote: {
    backgroundColor: '#fff8e1', marginHorizontal: 20, marginTop: 12,
    padding: 12, borderRadius: 14,
  },
  deliveryNoteText: { color: '#888', fontSize: 13, textAlign: 'center' },

  summary: {
    backgroundColor: '#fff', marginHorizontal: 20, marginTop: 12,
    borderRadius: 18, padding: 18,
    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  },
  summaryTitle: { fontSize: 16, fontWeight: '800', color: '#1a1a2e', marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 14, color: '#888' },
  summaryValue: { fontSize: 14, color: '#888', fontWeight: '600' },
  summaryBold: { color: '#1a1a2e', fontSize: 16, fontWeight: '800' },
  summaryHighlight: { color: '#34c759' },
  summaryDivider: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 10 },

  addressCard: {
    backgroundColor: '#fff', marginHorizontal: 20, marginTop: 12,
    borderRadius: 18, padding: 16, gap: 4,
    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  },
  addressLabel: { fontSize: 12, color: '#888', fontWeight: '600' },
  addressValue: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  changeAddress: { fontSize: 13, color: '#e94560', fontWeight: '600', marginTop: 2 },

  checkoutWrapper: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 20, paddingBottom: 36,
    backgroundColor: 'rgba(255,255,255,0.97)',
  },
  checkoutBtn: {
    backgroundColor: '#e94560', paddingVertical: 18,
    borderRadius: 18, alignItems: 'center',
  },
  checkoutPressed: { opacity: 0.85 },
  checkoutText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
