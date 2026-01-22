# Scalable Leaderboard Backend

A high-performance leaderboard system built with Golang, designed to handle millions of users with fast read/write operations.

## Features

- **In-memory storage** with optimized ranking using frequency buckets
- **Tie-aware ranking** - users with same rating share the same rank
- **Fast concurrent reads** using RWMutex for non-blocking queries
- **Copy-on-write pattern** for leaderboard updates without blocking reads
- **Real-time rating updates** via background goroutine
- **Efficient search** with username indexing
- **Scalable architecture** - handles 10,000+ users, designed for millions

## Technical Highlights

### Optimized Ranking Algorithm
- Uses frequency array (buckets) for O(n) ranking instead of O(n log n) sorting
- Since ratings are bounded [100, 5000], we leverage counting approach
- Tie-aware ranking: same rating = same rank, next rank skips correctly

### Concurrency Model
- **RWMutex** for safe concurrent access
- **Copy-on-write** pattern: updates create new sorted list without blocking reads
- **Background goroutine** updates random user ratings every second
- Read operations remain fast even during updates

## API Endpoints

### 1. Get Leaderboard
```
GET /leaderboard?limit=100
```

**Parameters:**
- `limit` (optional): Number of top users to return (default: 100)

**Response:**
```json
[
  {
    "id": 7234,
    "username": "user_7234",
    "rating": 4987,
    "rank": 1
  },
  {
    "id": 3421,
    "username": "user_3421",
    "rating": 4987,
    "rank": 1
  },
  {
    "id": 1523,
    "username": "user_1523",
    "rating": 4985,
    "rank": 3
  }
]
```

### 2. Search User
```
GET /search?query=rahul
```

**Parameters:**
- `query` (required): Username search string (case-insensitive, partial match)

**Response:**
```json
[
  {
    "id": 1234,
    "username": "user_rahul_123",
    "rating": 3456,
    "rank": 234
  }
]
```

## Running the Application

### Prerequisites
- Go 1.16 or higher

### Quick Start

1. **Clone or navigate to the project directory:**
```bash
cd backend
```

2. **Run the application:**
```bash
go run .
```

3. **The server will:**
   - Seed 10,000 users with random ratings (100-5000)
   - Start background rating updater
   - Listen on port 8080


## Project Structure

```
backend/
├── main.go          # HTTP server setup and route handlers
├── leaderboard.go   # Core leaderboard logic, data structures, and algorithms
└── README.md       
```

## Architecture Details

### Data Structures

1. **User Map** (`map[int]*User`): O(1) lookup by user ID
2. **Sorted User List** (`[]*User`): Pre-sorted for fast leaderboard queries
3. **Username Index** (`map[string][]*User`): Fast username search
4. **Rating Buckets** (`[4901]int`): Frequency array for O(n) ranking

### Ranking Logic

```
Rating 5000: 2 users → Rank 1, 1
Rating 4999: 1 user  → Rank 3
Rating 4998: 3 users → Rank 4, 4, 4
Rating 4997: 1 user  → Rank 7
```

Ranks skip correctly after ties (1, 1, 3, 4, 4, 4, 7...).

### Background Updater

- Runs every 1 second
- Updates 10-50 random users per update cycle
- New ratings are random between 100-5000
- Automatically recalculates ranks after each update
- Non-blocking: read operations remain fast
