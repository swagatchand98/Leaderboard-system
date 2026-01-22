import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { colors, deviceConfig, moderateScale } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textDim,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 3,
          borderTopColor: colors.primary,
          height: deviceConfig.isSmallDevice ? 60 : 80,
          paddingBottom: 2,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: moderateScale(12, 0.2),
          fontWeight: "400",
          letterSpacing: 1,
          textTransform: "uppercase",
        },
        tabBarIconStyle: {
          marginBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Leaderboard",
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? moderateScale(30) : moderateScale(28)}
              name="trophy.fill"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Search",
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? moderateScale(30) : moderateScale(28)}
              name="magnifyingglass"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
