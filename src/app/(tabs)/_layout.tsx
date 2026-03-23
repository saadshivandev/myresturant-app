import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps } from 'expo-router/ui';
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const TAB_ITEMS = [
  { name: '(home)', href: '/(tabs)/(home)' as any, emoji: '🏠', label: 'Home' },
  { name: '(pickup)', href: '/(tabs)/(pickup)' as any, emoji: '🛍️', label: 'Pickup' },
  { name: '(search)', href: '/(tabs)/(search)' as any, emoji: '🔍', label: 'Search' },
  { name: '(rewards)', href: '/(tabs)/(rewards)' as any, emoji: '🎁', label: 'Rewards' },
  { name: '(activity)', href: '/(tabs)/(activity)' as any, emoji: '📋', label: 'Activity' },
];

export default function TabLayout() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <View style={styles.tabBar}>
          {TAB_ITEMS.map((tab) => (
            <TabTrigger
              key={tab.name}
              name={tab.name}
              href={tab.href}
              asChild>
              <TabButton emoji={tab.emoji} label={tab.label} />
            </TabTrigger>
          ))}
        </View>
      </TabList>
    </Tabs>
  );
}

function TabButton({ emoji, label, isFocused, ...props }: TabTriggerSlotProps & { emoji: string; label: string }) {
  return (
    <Pressable {...props} style={styles.tabButton}>
      <View style={[styles.iconWrap, isFocused && styles.iconWrapActive]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={[styles.label, isFocused && styles.labelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    paddingTop: 10,
    paddingBottom: 28,
    paddingHorizontal: 4,
    borderTopWidth: 0,
    boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 44,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapActive: {
    backgroundColor: '#e94560',
  },
  emoji: {
    fontSize: 20,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.45)',
  },
  labelActive: {
    color: '#ffffff',
  },
});
