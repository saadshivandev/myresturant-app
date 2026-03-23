import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';

const ORDERS = [
  {
    id: '1',
    restaurant: 'Wok & Roll Kitchen',
    date: 'Today, 1:30 PM',
    status: 'Delivered',
    statusColor: '#34c759',
    items: 'Pad Thai, Spring Rolls (x2)',
    total: '$24.50',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '2',
    restaurant: 'The Crispy Shack',
    date: 'Yesterday, 7:45 PM',
    status: 'Delivered',
    statusColor: '#34c759',
    items: 'Double Burger, Fries, Cola',
    total: '$18.90',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '3',
    restaurant: 'Kyoto Noodle Bar',
    date: 'Mar 20, 12:15 PM',
    status: 'Delivered',
    statusColor: '#34c759',
    items: 'Ramen Bowl, Gyoza (x4)',
    total: '$31.20',
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '4',
    restaurant: 'Mama\'s Soul Food',
    date: 'Mar 18, 6:00 PM',
    status: 'Delivered',
    statusColor: '#34c759',
    items: 'Fried Chicken, Mac & Cheese',
    total: '$22.75',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '5',
    restaurant: 'Aroma Garden',
    date: 'Mar 15, 8:30 PM',
    status: 'Cancelled',
    statusColor: '#e94560',
    items: 'Green Curry, Jasmine Rice',
    total: '$19.00',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=300',
  },
];

export default function ActivityScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>📋 Activity</Text>
          <Text style={styles.headerSub}>Your order history</Text>
        </View>

        {/* Summary Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.summaryScroll}>
          <SummaryCard emoji="🛍️" label="Total Orders" value="23" bg="#1a1a2e" textColor="#fff" />
          <SummaryCard emoji="💸" label="Total Spent" value="$412" bg="#e94560" textColor="#fff" />
          <SummaryCard emoji="⭐" label="Avg Rating" value="4.8" bg="#FFE66D" textColor="#1a1a2e" />
        </ScrollView>

        {/* Order List */}
        <Text style={styles.sectionTitle}>Recent Orders</Text>

        {ORDERS.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderTop}>
              <Image source={{ uri: order.image }} style={styles.orderImage} contentFit="cover" />
              <View style={styles.orderInfo}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderRestaurant}>{order.restaurant}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: order.statusColor + '22' }]}>
                    <Text style={[styles.statusText, { color: order.statusColor }]}>{order.status}</Text>
                  </View>
                </View>
                <Text style={styles.orderDate}>{order.date}</Text>
                <Text style={styles.orderItems} numberOfLines={1}>{order.items}</Text>
              </View>
            </View>
            <View style={styles.orderBottom}>
              <Text style={styles.orderTotal}>Total: <Text style={styles.orderTotalBold}>{order.total}</Text></Text>
              <View style={styles.reorderBtn}>
                <Text style={styles.reorderText}>Reorder</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>
    </>
  );
}

function SummaryCard({ emoji, label, value, bg, textColor }: any) {
  return (
    <View style={[styles.summaryCard, { backgroundColor: bg }]}>
      <Text style={styles.summaryEmoji}>{emoji}</Text>
      <Text style={[styles.summaryValue, { color: textColor }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: textColor, opacity: 0.7 }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { paddingHorizontal: 24, paddingTop: 64, paddingBottom: 24, backgroundColor: '#1a1a2e' },
  headerTitle: { fontSize: 30, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  summaryScroll: { paddingHorizontal: 20, paddingVertical: 20, flexGrow: 0 },
  summaryCard: {
    width: 130, padding: 18, borderRadius: 20, marginRight: 12,
    alignItems: 'center', gap: 4,
  },
  summaryEmoji: { fontSize: 28, marginBottom: 4 },
  summaryValue: { fontSize: 24, fontWeight: '900' },
  summaryLabel: { fontSize: 12, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a2e', paddingHorizontal: 20, marginBottom: 14 },
  orderCard: {
    backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 14,
    borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  orderTop: { flexDirection: 'row', padding: 14, gap: 14 },
  orderImage: { width: 70, height: 70, borderRadius: 14 },
  orderInfo: { flex: 1, justifyContent: 'center', gap: 4 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderRestaurant: { fontSize: 14, fontWeight: '700', color: '#1a1a2e', flex: 1 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '700' },
  orderDate: { fontSize: 12, color: '#888' },
  orderItems: { fontSize: 12, color: '#555' },
  orderBottom: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#f0f0f0',
  },
  orderTotal: { fontSize: 13, color: '#555' },
  orderTotalBold: { fontWeight: '700', color: '#1a1a2e' },
  reorderBtn: { backgroundColor: '#1a1a2e', paddingHorizontal: 16, paddingVertical: 7, borderRadius: 10 },
  reorderText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
