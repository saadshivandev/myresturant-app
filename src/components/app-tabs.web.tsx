/**
 * Web-only tab bar rendered as a floating bottom pill.
 * Uses expo-router/ui Tabs primitives so routing stays file-system driven.
 */
import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
  type TabListProps,
} from 'expo-router/ui';
import React from 'react';
import { Pressable, View, StyleSheet, Text } from 'react-native';

import { Brand, MAX_CONTENT_WIDTH, Spacing } from '@/constants/theme';

const TAB_ITEMS = [
  { name: '(home)',     href: '/(home)'     as any, label: 'Home'     },
  { name: '(pickup)',   href: '/(pickup)'   as any, label: 'Pickup'   },
  { name: '(search)',   href: '/(search)'   as any, label: 'Search'   },
  { name: '(rewards)',  href: '/(rewards)'  as any, label: 'Rewards'  },
  { name: '(activity)', href: '/(activity)' as any, label: 'Activity' },
];

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <WebTabBar>
          {TAB_ITEMS.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <WebTabButton label={tab.label} />
            </TabTrigger>
          ))}
        </WebTabBar>
      </TabList>
    </Tabs>
  );
}

function WebTabButton({ label, isFocused, ...props }: TabTriggerSlotProps & { label: string }) {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [styles.tabBtn, pressed && styles.pressed]}>
      <View style={[styles.tabBtnInner, isFocused && styles.tabBtnActive]}>
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

function WebTabBar({ children, ...props }: TabListProps) {
  return (
    <View {...props} style={styles.barOuter}>
      <View style={styles.barInner}>
        <Text style={styles.brand}>🍔 Bite</Text>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
  },
  barInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Brand.primary,
    borderRadius: 999,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xs,
    maxWidth: MAX_CONTENT_WIDTH,
    width: '100%',
  },
  brand: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginRight: 'auto',
  },
  tabBtn: { borderRadius: 999 },
  tabBtnInner: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
  },
  tabBtnActive: { backgroundColor: Brand.accent },
  tabLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 14, fontWeight: '600' },
  tabLabelActive: { color: '#fff' },
  pressed: { opacity: 0.7 },
});
