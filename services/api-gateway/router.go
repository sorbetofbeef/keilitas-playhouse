package main

import (
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

func setupRouter(h Handlers, mq *messaging.RabbitMQ) *http.ServeMux {
	authMiddleware := NewAuthMiddleware(h)
	mux := http.NewServeMux()

	// Public Routes
	mux.HandleFunc("POST /register", h.hanldeRegisterUser)
	mux.HandleFunc("POST /login", h.hanldeLoginUser)
	mux.HandleFunc("POST /renew", h.handleRenewAccessToken)

	mux.HandleFunc("GET /images", h.handleFetchImages)
	mux.HandleFunc("GET /images/{image_id}", h.handleFetchImageByID)

	// Private Routes
	auth := http.NewServeMux()
	auth.HandleFunc("POST /logout", h.handleLogoutUser)

	auth.HandleFunc("PUT /user", h.handleUpdateUser)
	auth.HandleFunc("DELETE /user", h.handleDeleteUser)
	auth.HandleFunc("GET /user", h.handleFetchUser)

	auth.HandleFunc("GET /user/settings", h.handleFetchAccountSettings)
	auth.HandleFunc("PUT /user/settings", h.handleUpdateAccountSettings)

	auth.HandleFunc("POST /user/images", h.handleUploadImage)
	auth.HandleFunc("GET /user/images", h.handleFetchImagesByOwnerID)
	auth.HandleFunc("DELETE /user/images/{image_id}", h.handleDeleteImage)
	auth.HandleFunc("PUT /user/images/{image_id}", h.handleUpdateImage)

	auth.HandleFunc("POST /user/videos", h.handleUploadVideo)
	auth.HandleFunc("PUT /user/videos/{video_id}", h.handleUpdateVideo)
	auth.HandleFunc("DELETE /user/videos/{video_id}", h.handleDeleteVideo)

	// WebSockets
	ws := http.NewServeMux()
	ws.HandleFunc("/process/image", func(w http.ResponseWriter, r *http.Request) {
		handleProcessorWebSocket(w, r, mq)
	})
	ws.HandleFunc("/events", func(w http.ResponseWriter, r *http.Request) {
		handleEventsWebSocket(w, r, mq)
	})

	// Middleware
	v1 := http.NewServeMux()
	mux.Handle("/auth/", authMiddleware(http.StripPrefix("/auth", auth)))
	v1.Handle("/api/v1/", enableCORS(http.StripPrefix("/api/v1", mux)))
	v1.Handle("/ws/v1/", enableCORS(http.StripPrefix("/ws/v1", ws)))
	return v1
}

func NewHttpClient() *http.Client {
	client := http.DefaultClient
	return client
}
