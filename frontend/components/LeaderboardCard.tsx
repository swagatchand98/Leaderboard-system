import {
  borderRadius,
  colors,
  deviceConfig,
  moderateScale,
  spacing,
  typography,
} from "@/constants/theme";
import { LeaderboardEntry } from "@/types/leaderboard";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface LeaderboardCardProps {
  entry: LeaderboardEntry;
}

export const LeaderboardCard: React.FC<LeaderboardCardProps> = ({ entry }) => {
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const getRankColor = (rank: number) => {
    if (rank === 1) return colors.rankGold;
    if (rank === 2) return colors.rankSilver;
    if (rank === 3) return colors.rankBronze;
    return colors.primary;
  };

  const getRankGlow = (rank: number) => {
    if (rank === 1) return colors.rankGoldGlow;
    if (rank === 2) return colors.rankSilverGlow;
    if (rank === 3) return colors.rankBronzeGlow;
    return colors.primaryGlow;
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }, { translateY: pressed.value * -2 }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
    pressed.value = withSpring(1);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    pressed.value = withSpring(0);
  };

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.topEdge} />

        <View
          style={[
            styles.rankBadge,
            {
              borderColor: getRankColor(entry.rank),
              shadowColor: getRankGlow(entry.rank),
            },
          ]}
        >
          <View style={styles.rankBadgeInner}>
            <Text
              style={[styles.rankText, { color: getRankColor(entry.rank) }]}
            >
              #{entry.rank}
            </Text>
          </View>
          {/* Rank badge glow effect */}
          <View
            style={[
              styles.rankGlow,
              { backgroundColor: getRankGlow(entry.rank) },
            ]}
          />
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.username} numberOfLines={1}>
            {entry.username}
          </Text>
          <View style={styles.usernameUnderline} />
        </View>

        <View style={styles.ratingContainer}>
          <View style={styles.ratingInner}>
            <Text style={styles.rating}>{entry.rating}</Text>
            <Text style={styles.ratingLabel}>RTG</Text>
          </View>
          <View style={styles.ratingEdge} />
        </View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    borderBottomWidth: 4,
    borderRightWidth: 3,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    position: "relative",
    overflow: "visible",
  },
  topEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.highlight,
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
  },
  rankBadge: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: borderRadius.sm,
    borderWidth: deviceConfig.isSmallDevice ? 2 : 3,
    borderBottomWidth: deviceConfig.isSmallDevice ? 4 : 5,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
    position: "relative",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 8,
  },
  rankBadgeInner: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  rankGlow: {
    position: "absolute",
    width: "120%",
    height: "120%",
    borderRadius: borderRadius.sm,
    opacity: 0.3,
    zIndex: 0,
  },
  rankText: {
    ...typography.body,
    fontWeight: "900",
    fontSize: moderateScale(15, 0.2),
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  userInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  username: {
    ...typography.body,
    color: colors.text,
    fontWeight: "700",
    fontSize: moderateScale(17, 0.2),
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  usernameUnderline: {
    height: 2,
    backgroundColor: colors.primary,
    marginTop: 4,
    width: "50%",
    opacity: 0.6,
  },
  ratingContainer: {
    position: "relative",
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRightWidth: 3,
    borderColor: colors.primary,
    borderRadius: borderRadius.sm,
    minWidth: moderateScale(85),
    overflow: "hidden",
  },
  ratingInner: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: "center",
  },
  ratingEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primaryGlow,
  },
  rating: {
    ...typography.heading,
    color: colors.primary,
    fontWeight: "900",
    fontSize: moderateScale(22, 0.2),
    textShadowColor: colors.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  ratingLabel: {
    ...typography.small,
    color: colors.textDim,
    marginTop: 2,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
