package main

import (
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/mw"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

func setupRouter(h domain.HTTPAdapter, sock domain.WebSocketServer, mq *messaging.RabbitMQ) *http.ServeMux {
	authMiddleware := mw.NewAuthMiddleware(h)
	mux := http.NewServeMux()

	// Public Routes
	mux.HandleFunc("POST /register", h.RegisterUser)
	mux.HandleFunc("POST /login", h.LoginUser)
	mux.HandleFunc("POST /renew", h.RenewAccessToken)

	mux.HandleFunc("GET /images", h.FetchImages)
	mux.HandleFunc("GET /images/{image_id}", h.FetchImageByID)

	mux.HandleFunc("GET /videos", h.FetchVideos)
	mux.HandleFunc("GET /videos/{video_id}", h.FetchVideoByID)

	// Private Routes
	auth := http.NewServeMux()
	auth.HandleFunc("POST /logout", h.LogoutUser)

	auth.HandleFunc("PUT /user", h.UpdateUser)
	auth.HandleFunc("DELETE /user", h.DeleteUser)
	auth.HandleFunc("GET /user", h.FetchUser)

	auth.HandleFunc("GET /user/settings", h.FetchAccountSettings)
	auth.HandleFunc("PUT /user/settings", h.UpdateAccountSettings)

	auth.HandleFunc("POST /user/images", h.UploadImage)
	auth.HandleFunc("GET /user/images", h.FetchImagesByOwnerID)
	auth.HandleFunc("DELETE /user/images/{image_id}", h.DeleteImage)
	auth.HandleFunc("PUT /user/images/{image_id}", h.UpdateImage)

	auth.HandleFunc("GET /user/videos", h.FetchVideosByOwnerID)
	auth.HandleFunc("POST /user/videos", h.UploadVideo)
	auth.HandleFunc("DELETE /user/videos", h.DeleteVideo)
	auth.HandleFunc("PUT /user/videos/{video_id}", h.UpdateVideo)

	// WebSockets
	ws := http.NewServeMux()
	ws.HandleFunc("/process/video", func(w http.ResponseWriter, r *http.Request) {
		sock.VidProcessorWebSocket(w, r, mq)
	})
	ws.HandleFunc("/process/image", func(w http.ResponseWriter, r *http.Request) {
		sock.ImgProcessorWebSocket(w, r, mq)
	})
	ws.HandleFunc("/events", func(w http.ResponseWriter, r *http.Request) {
		sock.EventsWebSocket(w, r, mq)
	})

	// Middleware
	v1 := http.NewServeMux()
	mux.Handle("/auth/", authMiddleware(http.StripPrefix("/auth", auth)))
	v1.Handle("/api/v1/", mw.EnableCORS(http.StripPrefix("/api/v1", mux)))
	v1.Handle("/ws/v1/", mw.EnableCORS(http.StripPrefix("/ws/v1", ws)))
	return v1
}

func NewHttpClient() *http.Client {
	client := http.DefaultClient
	return client
}
