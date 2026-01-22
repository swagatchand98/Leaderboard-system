export interface LeaderboardEntry {
  rank: number;
  username: string;
  rating: number;
  userId?: string;
}

export interface SearchResult {
  globalRank: number;
  username: string;
  rating: number;
  userId?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}
