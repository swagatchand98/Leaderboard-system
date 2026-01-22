import {
    borderRadius,
    colors,
    moderateScale,
    spacing,
    typography
} from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Pressable,
    StyleSheet,
    TextInput,
    TextInputProps,
    View,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

interface SearchInputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const focusScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: focusScale.value }],
    };
  });

  const handleFocus = () => {
    setIsFocused(true);
    focusScale.value = withSpring(1.02);
  };

  const handleBlur = () => {
    setIsFocused(false);
    focusScale.value = withSpring(1);
  };

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <View style={[styles.container, isFocused && styles.containerFocused]}>
        <View style={styles.topEdge} />
        <View style={styles.iconContainer}>
          <Ionicons
            name="search"
            size={22}
            color={isFocused ? colors.primary : colors.textSecondary}
            style={styles.icon}
          />
          {isFocused && <View style={styles.iconGlow} />}
        </View>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="SEARCH PLAYER..."
          placeholderTextColor={colors.textDim}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText("")}
            style={styles.clearButton}
          >
            <View style={styles.clearButtonInner}>
              <Ionicons name="close" size={18} color={colors.background} />
            </View>
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRightWidth: 3,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    position: "relative",
    overflow: "hidden",
  },
  containerFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.cardElevated,
  },
  topEdge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.highlight,
  },
  iconContainer: {
    position: "relative",
    marginRight: spacing.sm,
  },
  icon: {
    zIndex: 2,
  },
  iconGlow: {
    position: "absolute",
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: colors.primaryGlow,
    top: -4,
    left: -4,
    zIndex: 0,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.md,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  clearButton: {
    marginLeft: spacing.sm,
  },
  clearButtonInner: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primaryDark,
  },
});
