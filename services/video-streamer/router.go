package main

import "net/http"

func setupRouter() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /user/{owner_id}/video/{stream_id}", handleStream)
	mux.HandleFunc("GET /user/{owner_id}/live/{stream_id}", handleLiveStream)
	mux.HandleFunc("GET /user/{owner_id}/post/{post_id}", handlePostStream)

	auth := http.NewServeMux()
	auth.HandleFunc("GET /user/{owner_id}/video/{stream_id}", handlePrivateStream)
	auth.HandleFunc("GET /user/{owner_id}/live/{stream_id}", handlePrivateLiveStream)
	auth.HandleFunc("GET /user/{owner_id}/posts/{post_id}", handlePrivatePostStream)
	mux.Handle("/auth/", http.StripPrefix("/auth", auth))

	v1 := http.NewServeMux()
	v1.Handle("/streamer/v1/", http.StripPrefix("/streamer/v1", mux))

	return v1
}
