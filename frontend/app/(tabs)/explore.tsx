import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { SearchInput } from "@/components/SearchInput";
import { SearchResultCard } from "@/components/SearchResultCard";
import { API_CONFIG } from "@/config/api";
import { colors, moderateScale, spacing, typography } from "@/constants/theme";
import { useDebounce } from "@/hooks/useDebounce";
import { SearchResult } from "@/types/leaderboard";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    if (query.trim().length < 2) {
      setSearchResults([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      // Fetch result
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SEARCH}?query=${encodeURIComponent(query)}`,
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: SearchResult[] = await response.json();

      const limitedData = data.slice(0, 100);
      setSearchResults(limitedData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounce
  const debouncedSearch = useDebounce(
    performSearch,
    API_CONFIG.SEARCH_DEBOUNCE,
  );

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchQuery(text);
      debouncedSearch(text);
    },
    [debouncedSearch],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: SearchResult; index: number }) => (
      <SearchResultCard result={item} />
    ),
    [],
  );

  const keyExtractor = useCallback(
    (item: SearchResult, index: number) =>
      item.userId
        ? `${item.userId}-${item.globalRank}`
        : `search-${index}-${item.globalRank}`,
    [],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: 74,
      offset: 74 * index,
      index,
    }),
    [],
  );

  const renderContent = () => {
    if (loading) {
      return <LoadingState message="Searching..." />;
    }

    if (error) {
      return (
        <ErrorState
          message={error}
          onRetry={() => performSearch(searchQuery)}
        />
      );
    }

    if (!hasSearched) {
      return (
        <EmptyState
          icon="search-outline"
          title="Search for Players"
          message=""
        />
      );
    }

    if (searchResults.length === 0) {
      return (
        <EmptyState
          icon="person-outline"
          title="No Results"
          message={`No players found matching "${searchQuery}"`}
        />
      );
    }

    return (
      <View style={styles.resultsContainer}>
        <Text style={styles.resultCount}>
          {searchResults.length}{" "}
          {searchResults.length === 1 ? "result" : "results"} found
          {searchResults.length === 100 && " (showing first 100)"}
        </Text>
        <FlatList
          data={searchResults}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
          maxToRenderPerBatch={15}
          updateCellsBatchingPeriod={50}
          initialNumToRender={10}
          windowSize={10}
          removeClippedSubviews={true}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
        />
      </View>
    );
  };

  return (
    <View style={styles.container} >
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View style={styles.header}>
          <Text style={styles.title}>PLAYER SEARCH</Text>
          <Text style={styles.subtitle}>Find Live Rankings</Text>
        </View>

        <SearchInput value={searchQuery} onChangeText={handleSearchChange} />

        <View style={styles.content}>{renderContent()}</View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoid: {
    flex: 1,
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
  content: {
    flex: 1,
  },
  resultsContainer: {
    flex: 1,
  },
  listContent: {
    paddingVertical: spacing.sm,
  },
  resultCount: {
    ...typography.caption,
    color: colors.textSecondary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
