package main

import (
	"context"
	"log"
	"net/http"
	"strings"

	grpcclients "github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/grpc-clients"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
)

type (
	ContextUserIDKey    struct{}
	ContextUserEmailKey struct{}
	ContextUsernameKey  struct{}
	ContextUserRoleKey  struct{}
)

var (
	UserIDKey    = ContextUserIDKey{}
	UserEmailKey = ContextUserEmailKey{}
	UsernameKey  = ContextUsernameKey{}
	UserRoleKey  = ContextUserRoleKey{}
)

func enableCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")
		w.Header().Set("Access-Control-Allow-Credentials", "true")

		// allow preflight requests from the browser API
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func NewAuthMiddleware(h Handlers) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			log.Printf("Middleware hit")
			authService, err := grpcclients.NewGRPCAuthService(h.getAuthURL())
			if err != nil {
				errors.New(errors.API, err, "grpcclients.NewGRPCAuthService").Write(w)
				return
			}
			log.Printf("Auth service created on port: %s", h.getAuthURL())

			authHeader := r.Header.Get("Authorization")
			if authHeader == "" {
				errors.New(errors.Authorization, nil, "r.Header.Get").Write(w)
				return
			}

			accessToken, ok := strings.CutPrefix(authHeader, "Bearer ")
			if !ok {
				errors.New(errors.Request, nil, "strings.CutPrefix").Write(w)
				return
			}
			log.Printf("Access Token: %s", accessToken)
			protoReq := &pba.VerifyRequest{
				AccessToken: accessToken,
			}

			protoRes, err := authService.Client.VerifyAccessToken(r.Context(), protoReq)
			if err != nil {
				errors.New(errors.Access, err, "authService.Client.VerifyAccessToken").Write(w)
				return
			}
			claims := protoRes.GetAccessClaims()

			ctx := context.WithValue(r.Context(), UserIDKey, claims.GetUserId())
			ctx = context.WithValue(ctx, UserEmailKey, claims.GetUserEmail())
			ctx = context.WithValue(ctx, UsernameKey, claims.GetUsername())
			ctx = context.WithValue(ctx, UserRoleKey, claims.GetRole())
			req := r.WithContext(ctx)
			next.ServeHTTP(w, req)
		})
	}
}

func getClaimsFromContext(ctx context.Context) (map[string]string, bool) {
	userID, ok := ctx.Value(UserIDKey).(string)
	if !ok {
		return nil, false
	}
	userEmail, ok := ctx.Value(UserEmailKey).(string)
	if !ok {
		return nil, false
	}
	username, ok := ctx.Value(UsernameKey).(string)
	if !ok {
		return nil, false
	}
	userRole, ok := ctx.Value(UserRoleKey).(string)
	if !ok {
		return nil, false
	}

	claimsMap := map[string]string{"user_id": userID, "user_email": userEmail, "username": username, "user_role": userRole}
	return claimsMap, true
}
