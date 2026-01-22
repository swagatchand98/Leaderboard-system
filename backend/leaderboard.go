package main

import (
	"fmt"
	"math/rand"
	"sync"
	"time"
)

// User
type User struct {
	ID       int    `json:"id"`
	Username string `json:"username"`
	Rating   int    `json:"rating"`
	Rank     int    `json:"rank"`
}

// Leaderboard
type Leaderboard struct {
	users         map[int]*User
	sortedUsers   []*User
	usernameIndex map[string][]*User
	ratingBuckets [4901]int // Index = rating - 100, Value = count of users with that rating
	mu            sync.RWMutex
	nextID        int
}

//leaderboard instance
func NewLeaderboard() *Leaderboard {
	return &Leaderboard{
		users:         make(map[int]*User),
		sortedUsers:   make([]*User, 0),
		usernameIndex: make(map[string][]*User),
		nextID:        1,
	}
}

// SeedUsers with random ratings
func (lb *Leaderboard) SeedUsers(count int) {
	lb.mu.Lock()
	defer lb.mu.Unlock()

	rand.Seed(time.Now().UnixNano())

	for i := 0; i < count; i++ {
		user := &User{
			ID:       lb.nextID,
			Username: generateUsername(lb.nextID),
			Rating:   100 + rand.Intn(4901), // Random rating between 100 and 5000
		}
		
		lb.users[user.ID] = user
		lb.usernameIndex[user.Username] = append(lb.usernameIndex[user.Username], user)
		lb.ratingBuckets[user.Rating-100]++
		lb.nextID++
	}

	// Build sorted list
	lb.rebuildSortedList()
}

func generateUsername(id int) string {
	return fmt.Sprintf("user_%d", id)
}

//  sorts user list and recalculates ranks
func (lb *Leaderboard) rebuildSortedList() {
	
	newSorted := make([]*User, 0, len(lb.users))
	for _, user := range lb.users {
		newSorted = append(newSorted, user)
	}

	sorted := make([]*User, 0, len(newSorted))
	
	// Traverse buckets from highest to lowest rating
	for rating := 5000; rating >= 100; rating-- {
		bucketIdx := rating - 100
		if lb.ratingBuckets[bucketIdx] > 0 {
			// Collect all users with this rating
			for _, user := range newSorted {
				if user.Rating == rating {
					sorted = append(sorted, user)
				}
			}
		}
	}

	// calculate ranks (tie-aware)
	currentRank := 1
	for i := 0; i < len(sorted); i++ {
		if i > 0 && sorted[i].Rating != sorted[i-1].Rating {
			currentRank = i + 1
		}
		sorted[i].Rank = currentRank
	}

	lb.sortedUsers = sorted
}

// returns top N users from the leaderboard
func (lb *Leaderboard) GetTopUsers(limit int) []*User {
	lb.mu.RLock()
	defer lb.mu.RUnlock()

	if limit > len(lb.sortedUsers) {
		limit = len(lb.sortedUsers)
	}

	// Return a copy to avoid external modifications
	result := make([]*User, limit)
	for i := 0; i < limit; i++ {
		result[i] = &User{
			ID:       lb.sortedUsers[i].ID,
			Username: lb.sortedUsers[i].Username,
			Rating:   lb.sortedUsers[i].Rating,
			Rank:     lb.sortedUsers[i].Rank,
		}
	}

	return result
}

// finds users by username
func (lb *Leaderboard) SearchUsers(query string) []*User {
	lb.mu.RLock()
	defer lb.mu.RUnlock()

	result := make([]*User, 0)
	
	// search using username index
	for username, users := range lb.usernameIndex {
		if contains(username, query) {
			for _, user := range users {
				result = append(result, &User{
					ID:       user.ID,
					Username: user.Username,
					Rating:   user.Rating,
					Rank:     user.Rank,
				})
			}
		}
	}

	return result
}

func contains(s, substr string) bool {
	return len(s) >= len(substr) && (s == substr || 
		(len(s) > len(substr) && indexOf(s, substr) >= 0))
}

// finds the first occurrence of substr in s
func indexOf(s, substr string) int {
	for i := 0; i <= len(s)-len(substr); i++ {
		match := true
		for j := 0; j < len(substr); j++ {
			if s[i+j] != substr[j] {
				match = false
				break
			}
		}
		if match {
			return i
		}
	}
	return -1
}

// updates a user's rating and returns success status
func (lb *Leaderboard) UpdateUserRating(userID int, newRating int) bool {
	lb.mu.Lock()
	defer lb.mu.Unlock()

	user, exists := lb.users[userID]
	if !exists {
		return false
	}

	// Update frequency buckets
	lb.ratingBuckets[user.Rating-100]--
	lb.ratingBuckets[newRating-100]++

	user.Rating = newRating

	lb.rebuildSortedList()

	return true
}

// starts a goroutine that randomly updates user ratings
func (lb *Leaderboard) StartBackgroundUpdater() {
	ticker := time.NewTicker(1 * time.Second)
	defer ticker.Stop()

	rand.Seed(time.Now().UnixNano())

	for range ticker.C {
		// Update 10-50 random / second
		numUpdates := 10 + rand.Intn(41)
		
		lb.mu.RLock()
		totalUsers := len(lb.users)
		userIDs := make([]int, 0, numUpdates)
		
		for id := range lb.users {
			userIDs = append(userIDs, id)
			if len(userIDs) >= numUpdates {
				break
			}
		}
		lb.mu.RUnlock()

		// Update ratings
		for _, id := range userIDs {
			if id > 0 && id <= totalUsers {
				newRating := 100 + rand.Intn(4901)
				lb.UpdateUserRating(id, newRating)
			}
		}
	}
}
