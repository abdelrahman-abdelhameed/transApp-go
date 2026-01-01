package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"sync"
	"time"
)

// --- Models ---

type Booking struct {
	ID          string    `json:"id"`
	Customer    string    `json:"customer"`
	Origin      string    `json:"origin"`
	Destination string    `json:"destination"`
	Status      string    `json:"status"` // "pending", "transit", "delivered"
	CreatedAt   time.Time `json:"created_at"`
}

// --- Store ---

var (
	bookings = make(map[string]Booking)
	mu       sync.RWMutex
)

// --- Handlers ---

func enableCors(w *http.ResponseWriter) {
	(*w).Header().Set("Access-Control-Allow-Origin", "*")
	(*w).Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
	(*w).Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")
}

func bookingHandler(w http.ResponseWriter, r *http.Request) {
	enableCors(&w)
	if r.Method == "OPTIONS" {
		return
	}

	switch r.Method {
	case "POST":
		var b Booking
		if err := json.NewDecoder(r.Body).Decode(&b); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		mu.Lock()
		b.ID = fmt.Sprintf("B%d", len(bookings)+1)
		b.Status = "pending"
		b.CreatedAt = time.Now()
		bookings[b.ID] = b
		mu.Unlock()

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(b)

	case "GET":
		// Simple list for MVP
		mu.RLock()
		defer mu.RUnlock()
		var list []Booking
		for _, b := range bookings {
			list = append(list, b)
		}
		json.NewEncoder(w).Encode(list)

	case "PUT":
		var update struct {
			ID     string `json:"id"`
			Status string `json:"status"`
		}
		if err := json.NewDecoder(r.Body).Decode(&update); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		mu.Lock()
		if b, ok := bookings[update.ID]; ok {
			b.Status = update.Status
			bookings[update.ID] = b
			mu.Unlock()
			json.NewEncoder(w).Encode(b)
		} else {
			mu.Unlock()
			http.Error(w, "Booking not found", http.StatusNotFound)
		}

	}
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/bookings", bookingHandler)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("Server starting on port %s...\n", port)
	if err := http.ListenAndServe(":"+port, mux); err != nil {
		log.Fatal(err)
	}
}
