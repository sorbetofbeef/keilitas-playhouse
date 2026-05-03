package main

import (
	"net/http"
	"time"
)

func setRefreshCookie(w http.ResponseWriter, refreshToken string, maxAge time.Duration) {
	// Set refresh token as HTTP-only cookie for added security
	http.SetCookie(w, &http.Cookie{
		Name:     "refresh_token",
		Domain:   "localhost",
		Value:    refreshToken,
		HttpOnly: true,
		Secure:   true, // Always use HTTPS in production
		SameSite: http.SameSiteStrictMode,
		Path:     "/",
		MaxAge:   int(maxAge / time.Second),
	})
}

func revokeRefreshCookie(w http.ResponseWriter) {
	// Revoke refresh cookie token as HTTP-only cookie for added security
	http.SetCookie(w, &http.Cookie{
		Name:     "refresh_token",
		Domain:   "localhost",
		Value:    "",
		HttpOnly: true,
		Secure:   true, // Always use HTTPS in production
		SameSite: http.SameSiteStrictMode,
		Path:     "/",
		MaxAge:   0,
	})
}
