import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LeaderboardCard } from "@/components/LeaderboardCard";
import { LoadingState } from "@/components/LoadingState";
import { API_CONFIG } from "@/config/api";
import { colors, moderateScale, spacing, typography } from "@/constants/theme";
import { LeaderboardEntry } from "@/types/leaderboard";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchLeaderboard = async (isRefresh: boolean = false) => {
    try {
      if (!isRefresh) setLoading(true);
      setError(null);

      // Fetch from backend API
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LEADERBOARD}?limit=100`,
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: LeaderboardEntry[] = await response.json();
      setLeaderboard(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load leaderboard",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchLeaderboard(true);
  }, []);

  useEffect(() => {
    fetchLeaderboard();

    // Auto-refresh every 3 seconds
    intervalRef.current = setInterval(() => {
      fetchLeaderboard(true);
    }, API_CONFIG.REFRESH_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: LeaderboardEntry }) => <LeaderboardCard entry={item} />,
    [],
  );

  const keyExtractor = useCallback(
    (item: LeaderboardEntry, index: number) =>
      item.userId
        ? `${item.userId}-${item.rank}`
        : `user-${index}-${item.rank}`,
    [],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: 74, // Approximate height of LeaderboardCard
      offset: 74 * index,
      index,
    }),
    [],
  );

  if (loading && leaderboard.length === 0) {
    return <LoadingState message="Loading leaderboard..." />;
  }

  if (error && leaderboard.length === 0) {
    return <ErrorState message={error} onRetry={() => fetchLeaderboard()} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>LEADERBOARD</Text>
        <Text style={styles.subtitle}>Live Rankings</Text>
      </View>

      {leaderboard.length === 0 ? (
        <EmptyState
          icon="trophy-outline"
          title="No rankings yet"
          message="Be the first to play and claim the top spot!"
        />
      ) : (
        <FlatList
          data={leaderboard}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
          maxToRenderPerBatch={20}
          updateCellsBatchingPeriod={50}
          initialNumToRender={15}
          windowSize={10}
          removeClippedSubviews={true}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: 60,
    paddingBottom: spacing.lg,
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
    backgroundColor: colors.surface,
    position: "relative",
  },
  title: {
    ...typography.title,
    color: colors.primary,
    textAlign: "center",
    fontWeight: "900",
    fontSize: moderateScale(32, 0.2),
    letterSpacing: 2,
    textTransform: "uppercase",
    textShadowColor: colors.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.sm,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  listContent: {
    paddingVertical: spacing.md,
  },
});
