import { Tabs } from 'expo-router';
import React from 'react';
import { useWindowDimensions } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#f9f7ee',
  gold: '#c97913',
  muted: '#77766f',
  divider: '#dfd9c8',
};

export default function TabLayout() {
  const { width } = useWindowDimensions();
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.muted,
        tabBarButton: HapticTab,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.cream,
          borderTopColor: colors.divider,
          borderTopWidth: 1,
          height: scale(96),
          paddingBottom: scale(22),
          paddingTop: scale(10),
        },
        tabBarItemStyle: {
          height: scale(58),
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={scale(35)} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={scale(35)} name="calendar" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="collection"
        options={{
          title: 'Badges',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={scale(36)} name="rosette" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={scale(36)} name="person" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
