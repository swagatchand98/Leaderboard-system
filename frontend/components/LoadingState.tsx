import { borderRadius, colors, spacing, typography } from "@/constants/theme";
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Loading...",
}) => {
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1.1, { duration: 800 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulse.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.loadingBox, animatedStyle]}>
        <View style={styles.boxInner}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
        <View style={styles.boxEdge} />
      </Animated.View>
      <View style={styles.messageBox}>
        <Text style={styles.message}>{message}</Text>
        <View style={styles.messageUnderline} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  loadingBox: {
    backgroundColor: colors.card,
    borderWidth: 3,
    borderBottomWidth: 6,
    borderRightWidth: 5,
    borderColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  boxInner: {
    padding: spacing.md,
  },
  boxEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.primaryGlow,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  messageBox: {
    alignItems: "center",
  },
  message: {
    ...typography.body,
    color: colors.text,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  messageUnderline: {
    height: 3,
    backgroundColor: colors.primary,
    width: 60,
    marginTop: spacing.sm,
  },
});
