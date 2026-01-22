# Leaderboard System - Frontend

A high-performance, scalable leaderboard system built with React Native and Expo. Features real-time rankings, instant search, and a gaming-inspired UI optimized for 10k+ concurrent users.

## 🎮 Features

- **Live Leaderboard** - Real-time rankings with auto-refresh every 3 seconds
- **Instant Search** - Debounced search (300ms) for finding player rankings
- **Performance Optimized** - Handles 10k+ users smoothly with FlatList optimizations
- **Gaming UI** - Black, white, and pale lime green theme with boxy, interactive design
- **Cross-Platform** - Works on iOS, Android, and Web
- **Responsive Design** - Smooth experience on mobile and web

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Clone the repository and navigate to the frontend directory

2. Install dependencies

   ```bash
   npm install
   ```

3. Set up environment variables

   Create a `.env` file in the root directory (or copy from `.env.example`):

   ```env
   EXPO_PUBLIC_API_URL=http://localhost:3000
   ```

4. Start the development server

   ```bash
   npx expo start
   ```

5. Open the app
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app for physical device

## 📱 Screens

### Leaderboard Screen

- Displays rankings in a scrollable list
- Shows: Rank | Username | Rating
- Auto-refreshes every 3 seconds
- Pull-to-refresh functionality
- Optimized for smooth scrolling with 10k+ entries

### Search Screen

- Real-time username search
- Debounced input (300ms delay)
- Shows: Global Rank | Username | Rating
- Instant search results
- "No results" state handling

## 🎨 Theme & Design

**Color Palette:**

- Background: Pure Black (#000000)
- Primary Accent: Pale Lime Green (#CCFF00)
- Text: White (#FFFFFF)
- Secondary: Gray tones

**Design Philosophy:**

- Boxy, intuitive layout
- Interactive gaming feel
- High contrast for readability
- Special rank colors (Gold, Silver, Bronze for top 3)

## 🏗️ Project Structure

```
frontend/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Tab navigation
│   │   ├── index.tsx          # Leaderboard screen
│   │   └── explore.tsx        # Search screen
│   └── _layout.tsx            # Root layout
├── components/
│   ├── LeaderboardCard.tsx    # Leaderboard entry card
│   ├── SearchResultCard.tsx   # Search result card
│   ├── SearchInput.tsx        # Search input component
│   ├── LoadingState.tsx       # Loading indicator
│   ├── EmptyState.tsx         # Empty state component
│   └── ErrorState.tsx         # Error state component
├── config/
│   └── api.ts                 # API configuration
├── constants/
│   └── theme.ts               # Theme colors and styles
├── hooks/
│   └── useDebounce.ts         # Debounce hook
├── types/
│   └── leaderboard.ts         # TypeScript interfaces
└── .env                       # Environment variables
```

## ⚡ Performance Optimizations

### FlatList Optimizations

- `getItemLayout` - Pre-calculated item dimensions
- `maxToRenderPerBatch={20}` - Batch rendering
- `windowSize={10}` - Render window size
- `removeClippedSubviews={true}` - Memory optimization
- `initialNumToRender={15}` - Initial render count

### Search Optimization

- 300ms debounce on input
- Prevents excessive API calls
- Instant UI feedback

### Auto-Refresh

- 3-second interval for leaderboard updates
- Background refresh without blocking UI
- Cleanup on component unmount

## 🔌 API Integration

Currently using mock data. To integrate with a real backend:

1. Update `EXPO_PUBLIC_API_URL` in `.env` file
2. Uncomment API calls in:
   - `app/(tabs)/index.tsx` (Leaderboard)
   - `app/(tabs)/explore.tsx` (Search)

### Expected API Endpoints

**GET /leaderboard**

```json
[
  {
    "rank": 1,
    "username": "Player1",
    "rating": 3000,
    "userId": "user-1"
  }
]
```

**GET /search?username=query**

```json
[
  {
    "globalRank": 1,
    "username": "Player1",
    "rating": 3000,
    "userId": "user-1"
  }
]
```

## 🛠️ Development

### Available Scripts

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Run ESLint
```

### Environment Variables

- `EXPO_PUBLIC_API_URL` - Backend API base URL

## 📦 Dependencies

- **expo** - React Native framework
- **expo-router** - File-based routing
- **react-native** - Core React Native
- **@expo/vector-icons** - Icon library
- **expo-constants** - App constants
- **react-native-safe-area-context** - Safe area handling

## 🎯 Future Enhancements

- Real-time WebSocket updates
- User profiles
- Filtering and sorting options
- Pagination for large datasets
- Animations and transitions
- Dark/Light theme toggle
- Leaderboard history

## 📄 License

This project is part of a leaderboard system demo.

---

**Note:** This frontend is designed to work with a high-performance backend API. Currently using mock data for demonstration purposes.
