import {
    borderRadius,
    colors,
    spacing,
    typography
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Something went wrong",
  message,
  onRetry,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <View style={styles.iconInner}>
          <Ionicons
            name="alert-circle-outline"
            size={72}
            color={colors.error}
          />
        </View>
        <View
          style={[
            styles.iconEdge,
            { backgroundColor: "rgba(255, 59, 48, 0.3)" },
          ]}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <View
          style={[styles.titleUnderline, { backgroundColor: colors.error }]}
        />
        <Text style={styles.message}>{message}</Text>
      </View>
      {onRetry && (
        <Pressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onRetry}
        >
          <Animated.View style={[styles.retryButton, animatedStyle]}>
            <View style={styles.retryButtonInner}>
              <Ionicons
                name="refresh"
                size={20}
                color={colors.background}
                style={styles.retryIcon}
              />
              <Text style={styles.retryText}>RETRY</Text>
            </View>
            <View style={styles.retryEdge} />
          </Animated.View>
        </Pressable>
      )}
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
  iconBox: {
    position: "relative",
    backgroundColor: colors.card,
    borderWidth: 3,
    borderBottomWidth: 6,
    borderRightWidth: 5,
    borderColor: colors.error,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  iconInner: {
    zIndex: 2,
  },
  iconEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.heading,
    color: colors.text,
    textAlign: "center",
    fontWeight: "900",
    fontSize: 24,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  titleUnderline: {
    height: 3,
    width: 80,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    maxWidth: 280,
  },
  retryButton: {
    position: "relative",
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderBottomWidth: 5,
    borderRightWidth: 4,
    borderColor: colors.primaryDark,
    borderRadius: borderRadius.md,
    overflow: "hidden",
  },
  retryButtonInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  retryIcon: {
    marginRight: spacing.sm,
  },
  retryEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  retryText: {
    ...typography.body,
    color: colors.background,
    fontWeight: "900",
    letterSpacing: 2,
  },
});
