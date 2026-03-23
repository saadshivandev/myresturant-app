import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';

const POINTS = 1240;
const NEXT_REWARD = 1500;
const PROGRESS = POINTS / NEXT_REWARD;

const REWARDS = [
  {
    id: '1',
    title: 'Free Delivery',
    desc: 'On your next order',
    points: 200,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300',
    unlocked: true,
  },
  {
    id: '2',
    title: '$5 Off Coupon',
    desc: 'Min. order $20',
    points: 500,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=300',
    unlocked: true,
  },
  {
    id: '3',
    title: 'Free Dessert',
    desc: 'At any partner store',
    points: 800,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=300',
    unlocked: true,
  },
  {
    id: '4',
    title: 'Bite+ Elite 1 Month',
    desc: 'Free premium membership',
    points: 1500,
    image: 'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&q=80&w=300',
    unlocked: false,
  },
  {
    id: '5',
    title: '$20 Gift Card',
    desc: 'Any restaurant',
    points: 2000,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=300',
    unlocked: false,
  },
];

export default function RewardsScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false}>

        {/* Header Card */}
        <View style={styles.headerCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534531173927-aeb928d54385?auto=format&fit=crop&q=80&w=800' }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
          <View style={styles.headerOverlay} />
          <View style={styles.headerContent}>
            <Text style={styles.headerLabel}>🎁 Your Rewards</Text>
            <Text style={styles.pointsValue}>{POINTS.toLocaleString()}</Text>
            <Text style={styles.pointsLabel}>Bite Points</Text>

            <View style={styles.progressContainer}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${PROGRESS * 100}%` }]} />
              </View>
              <Text style={styles.progressLabel}>{NEXT_REWARD - POINTS} pts to next reward</Text>
            </View>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard emoji="🛍️" value="23" label="Orders" />
          <StatCard emoji="💰" value="$142" label="Saved" />
          <StatCard emoji="🔥" value="8" label="Streak" />
        </View>

        {/* Rewards */}
        <Text style={styles.sectionTitle}>🏆 Available Rewards</Text>

        {REWARDS.map((reward) => (
          <View key={reward.id} style={[styles.rewardCard, !reward.unlocked && styles.rewardLocked]}>
            <Image source={{ uri: reward.image }} style={styles.rewardImage} contentFit="cover" />
            {!reward.unlocked && <View style={styles.lockedOverlay} />}
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>{reward.title}</Text>
              <Text style={styles.rewardDesc}>{reward.desc}</Text>
              <View style={styles.rewardPointsRow}>
                <Text style={styles.rewardPoints}>⭐ {reward.points} pts</Text>
                {reward.unlocked
                  ? <View style={styles.redeemBtn}><Text style={styles.redeemText}>Redeem</Text></View>
                  : <Text style={styles.lockedText}>🔒 Locked</Text>
                }
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>
    </>
  );
}

function StatCard({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  headerCard: { height: 280, justifyContent: 'flex-end' },
  headerOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(26,26,46,0.75)' },
  headerContent: { padding: 28, alignItems: 'center' },
  headerLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600', marginBottom: 8 },
  pointsValue: { color: '#FFE66D', fontSize: 56, fontWeight: '900', lineHeight: 60 },
  pointsLabel: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 20 },
  progressContainer: { width: '100%', gap: 8 },
  progressTrack: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#e94560', borderRadius: 4 },
  progressLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 12, textAlign: 'center' },
  statsRow: { flexDirection: 'row', marginHorizontal: 20, marginTop: -20, gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 16,
    alignItems: 'center', gap: 4,
    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
  },
  statEmoji: { fontSize: 24 },
  statValue: { fontSize: 20, fontWeight: '800', color: '#1a1a2e' },
  statLabel: { fontSize: 12, color: '#888' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a2e', paddingHorizontal: 20, marginBottom: 14 },
  rewardCard: {
    flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 20,
    marginBottom: 12, borderRadius: 18, overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
  },
  rewardLocked: { opacity: 0.65 },
  rewardImage: { width: 90, height: 90 },
  lockedOverlay: { ...StyleSheet.absoluteFillObject, width: 90, backgroundColor: 'rgba(0,0,0,0.4)' },
  rewardInfo: { flex: 1, padding: 14, justifyContent: 'center', gap: 3 },
  rewardTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  rewardDesc: { fontSize: 12, color: '#888' },
  rewardPointsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  rewardPoints: { fontSize: 12, fontWeight: '700', color: '#555' },
  redeemBtn: { backgroundColor: '#e94560', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10 },
  redeemText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  lockedText: { fontSize: 12, color: '#aaa' },
});
