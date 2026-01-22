import { Dimensions, Platform } from "react-native";

// Responsive utilities
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Screen size breakpoints
const isSmallDevice = SCREEN_WIDTH < 375;
const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
const isLargeDevice = SCREEN_WIDTH >= 414;

// Responsive scaling functions
export const scale = (size: number): number => {
  const guidelineBaseWidth = 375; // iPhone X/11 Pro base
  return (SCREEN_WIDTH / guidelineBaseWidth) * size;
};

export const verticalScale = (size: number): number => {
  const guidelineBaseHeight = 812;
  return (SCREEN_HEIGHT / guidelineBaseHeight) * size;
};

export const moderateScale = (size: number, factor = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

// styling
export const colors = {
  background: "#000000", 
  surface: "#0A0A0A", 
  card: "#121212", 
  cardElevated: "#1A1A1A",
  border: "#2A2A2A", 
  borderBright: "#3A3A3A",

  primary: "#CCFF00",
  primaryDim: "#99CC00",
  primaryDark: "#669900",
  primaryGlow: "rgba(204, 255, 0, 0.3)",
  primaryShadow: "rgba(204, 255, 0, 0.5)",

  text: "#FFFFFF", 
  textSecondary: "#B3B3B3",
  textDim: "#666666", 

  success: "#CCFF00",
  error: "#FF3B30",
  warning: "#FFD60A",

  rankGold: "#FFD700",
  rankGoldGlow: "rgba(255, 215, 0, 0.4)",
  rankSilver: "#C0C0C0",
  rankSilverGlow: "rgba(192, 192, 192, 0.4)",
  rankBronze: "#CD7F32",
  rankBronzeGlow: "rgba(205, 127, 50, 0.4)",

  shadow: "rgba(0, 0, 0, 0.8)",
  shadowHard: "rgba(0, 0, 0, 0.95)",
  highlight: "rgba(255, 255, 255, 0.05)",
};

const tintColorLight = colors.primary;
const tintColorDark = colors.primary;

export const Colors = {
  light: {
    text: colors.text,
    background: colors.background,
    tint: tintColorLight,
    icon: colors.textSecondary,
    tabIconDefault: colors.textSecondary,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: colors.text,
    background: colors.background,
    tint: tintColorDark,
    icon: colors.textSecondary,
    tabIconDefault: colors.textSecondary,
    tabIconSelected: tintColorDark,
  },
};

// Responsive spacing
export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(48),
};

// Responsive border radius
export const borderRadius = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
};

export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 12,
  },
  glow: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
};

// Responsive typography
export const typography = {
  title: {
    fontSize: moderateScale(28, 0.3),
    fontWeight: "700" as const,
    letterSpacing: 0.5,
  },
  heading: {
    fontSize: moderateScale(20, 0.3),
    fontWeight: "600" as const,
  },
  body: {
    fontSize: moderateScale(16, 0.3),
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: moderateScale(14, 0.3),
    fontWeight: "400" as const,
  },
  small: {
    fontSize: moderateScale(12, 0.3),
    fontWeight: "400" as const,
  },
};

// Device-specific configurations
export const deviceConfig = {
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  isAndroid: Platform.OS === "android",
  isIOS: Platform.OS === "ios",
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
