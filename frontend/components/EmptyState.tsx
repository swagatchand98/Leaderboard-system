import {
    borderRadius,
    colors,
    moderateScale,
    spacing,
    typography,
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "search-outline",
  title,
  message,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <View style={styles.iconInner}>
          <Ionicons name={icon} size={72} color={colors.primary} />
        </View>
        <View style={styles.iconEdge} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.titleUnderline} />
        {message && <Text style={styles.message}>{message}</Text>}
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
  iconBox: {
    position: "relative",
    backgroundColor: colors.card,
    borderWidth: 3,
    borderBottomWidth: 6,
    borderRightWidth: 5,
    borderColor: colors.primary,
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
    backgroundColor: colors.primaryGlow,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
  },
  iconGlow: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: moderateScale(120),
    height: moderateScale(120),
    marginLeft: moderateScale(-60),
    marginTop: moderateScale(-60),
    backgroundColor: colors.primaryGlow,
    borderRadius: moderateScale(60),
    zIndex: 0,
  },
  textContainer: {
    alignItems: "center",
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
    backgroundColor: colors.primary,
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
});
