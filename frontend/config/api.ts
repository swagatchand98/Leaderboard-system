export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080",
  ENDPOINTS: {
    LEADERBOARD: "/leaderboard",
    SEARCH: "/search",
  },
  REFRESH_INTERVAL: 1500,
  SEARCH_DEBOUNCE: 300,
};
