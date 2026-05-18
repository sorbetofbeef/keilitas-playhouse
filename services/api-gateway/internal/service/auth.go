package service

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/domain"
	grpcclients "github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/grpc"
	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/mw"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	jsn "github.com/sorbetofbeef/keilitas-playhouse/shared/json"
)

type authService struct {
	authURL string
	timeout time.Duration
}

func newAuthService() *authService {
	return &authService{
		authURL: env.GetString("AUTH_SERVICE_URL", "auth-service:9094"),
		timeout: time.Second * 5,
	}
}

func (h *authService) GetAuthURL() string {
	return h.authURL
}

func (h *authService) RegisterUser(w http.ResponseWriter, r *http.Request) {
	// Decoding the HTTP request from the frontend client
	var httpReq domain.RegisterRequest
	if err := json.NewDecoder(r.Body).Decode(&httpReq); err != nil {
		errors.New(errors.Request, err, "json.NewDecoder.Decode").Write(w)
		return
	}
	defer func() {
		if err := r.Body.Close(); err != nil {
			errors.New(errors.Internal, err, "r.Body.Close").Write(w)
			return
		}
	}()
	log.Printf("HTTP request recieved: %+v", httpReq)

	// Validation
	if httpReq.Email == "" {
		errors.New(errors.Request, nil, "req.Email", "email required").Write(w)
		return
	}

	if httpReq.Username == "" {
		errors.New(errors.Request, nil, "req.Username", "username required").Write(w)
		return
	}

	if httpReq.Password == "" {
		errors.New(errors.Request, nil, "req.Password", "password required").Write(w)
		return
	}

	if httpReq.ConfirmPassword == "" {
		errors.New(errors.Request, nil, "req.ConfirmPassword", "password confirmation required").Write(w)
		return
	}

	if httpReq.ConfirmPassword != httpReq.Password {
		errors.New(errors.Request, nil, "req.Password != req.ConfirmPassword", "password confirmation must match original password").Write(w)
		return
	}

	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	// Create gRPC client for user-service
	authService, err := grpcclients.NewGRPCAuthService(h.authURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCAuthService").Write(w)
		return
	}
	defer authService.Close()
	log.Printf("gRPC client for user-service listening on: %s", h.authURL)

	// Routing microservice requests and responses
	log.Printf("Creating database user...\n")
	pbReq := httpReq.ToProto()
	pbRes, err := authService.Client.RegisterUser(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "authService.Client.RegisterUser", "user registration failed").Write(w)
		return
	}
	log.Printf("User created: %+v", pbRes)
	tokenPair := pbRes.GetTokenPair()
	accessClaims := tokenPair.GetAccessToken().GetClaims()
	refreshClaims := tokenPair.GetRefreshToken().GetClaims()

	loginData := &domain.LoginResponse{
		UserID:         accessClaims.GetUserId(),
		Username:       accessClaims.GetUsername(),
		UserEmail:      accessClaims.GetUserEmail(),
		AccessToken:    tokenPair.GetAccessToken().GetToken(),
		RefreshToken:   tokenPair.GetRefreshToken().GetToken(),
		AccessExpirey:  accessClaims.Exp.AsTime(),
		RefreshExpirey: refreshClaims.Exp.AsTime(),
	}

	// Creating HTTP response to send back to the frontend client
	// setRefreshCookie(w, tokenPair.GetRefreshToken().GetToken(), time.Until(tokenPair.GetRefreshToken().Claims.Exp.AsTime()))
	httpRes := contracts.APIResponse{Data: &loginData}
	log.Printf("Sending response to client\n")
	if err := jsn.WriteJSON(w, &httpRes, http.StatusCreated); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return

	}
}

func (h *authService) LoginUser(w http.ResponseWriter, r *http.Request) {
	// Decoding HTTP request from frontend client
	var httpReq domain.LoginRequest
	if err := json.NewDecoder(r.Body).Decode(&httpReq); err != nil {
		errors.New(errors.Request, err, "json.NewDecoder.Decode").Write(w)
		return
	}
	defer func() {
		if err := r.Body.Close(); err != nil {
			errors.New(errors.Internal, err, "r.Body.Close").Write(w)
			return
		}
	}()
	log.Printf("HTTP request recieved: %+v", httpReq)

	// Validation
	if httpReq.Email == "" {
		errors.New(errors.Request, nil, "req.Email", "email required").Write(w)
		return
	}

	if httpReq.Password == "" {
		errors.New(errors.Request, nil, "req.Password", "password required").Write(w)
		return
	}

	// Creating gRPC client for the auth-service
	authService, err := grpcclients.NewGRPCAuthService(h.authURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCAuthService").Write(w)
		return
	}
	defer authService.Close()
	log.Printf("gRPC client for auth-service listening on: %s", h.authURL)

	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	// Routing microservice requests and responses
	log.Printf("Logging in user...\n")
	pbReq := httpReq.ToProto()
	pbRes, err := authService.Client.LoginUser(ctx, pbReq)
	if err != nil {
		errors.New(errors.Authentication, err, "authService.Client.LoginUser", "invalid credentials").Write(w)
		return
	}
	log.Printf("Successfuly logged in user\n")

	// Creating HTTP response to send back to the frontend client
	tokenPair := pbRes.GetTokenPair()
	accessClaims := tokenPair.GetAccessToken().GetClaims()
	refreshClaims := tokenPair.GetRefreshToken().GetClaims()

	loginData := &domain.LoginResponse{
		UserID:         accessClaims.GetUserId(),
		Username:       accessClaims.GetUsername(),
		UserEmail:      accessClaims.GetUserEmail(),
		AccessToken:    tokenPair.GetAccessToken().GetToken(),
		RefreshToken:   tokenPair.GetRefreshToken().GetToken(),
		AccessExpirey:  accessClaims.Exp.AsTime(),
		RefreshExpirey: refreshClaims.Exp.AsTime(),
	}

	// setRefreshCookie(w, tokenPair.GetRefreshToken().GetToken(), time.Until(refreshClaims.GetExp().AsTime()))
	httpRes := contracts.APIResponse{Data: loginData}
	log.Printf("Sending response to client\n")
	if err := jsn.WriteJSON(w, &httpRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return

	}
}

func (h *authService) LogoutUser(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	claims, ok := mw.GetClaimsFromContext(ctx)
	if !ok {
		errors.New(errors.Authorization, nil, "getClaimsFromContext").Write(w)
		return
	}

	// revokeRefreshCookie(w)
	userID := claims["user_id"]
	res := contracts.APIResponse{
		Data:  userID,
		Error: nil,
	}
	if err := jsn.WriteJSON(w, &res); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *authService) RenewAccessToken(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	var httpReq domain.RenewTokenRequest
	authCookie, err := r.Cookie("auth-session")
	if err != nil {
		log.Printf("Auth Session cookie not set: %v", err)
	} else {
		log.Printf("Auth Cookie Name: %s", authCookie.Name)
	}

	// Try to get refresh token from cookie first
	cookie, err := r.Cookie("refresh_token")
	if err == nil {
		httpReq.RefreshToken = cookie.Value
		httpReq.RefreshExpirey = time.Duration(cookie.MaxAge)
	} else {
		// Fall back to request body
		if err := json.NewDecoder(r.Body).Decode(&httpReq); err != nil {
			errors.New(errors.Request, err, "json.NewDecoder.Decode").Write(w)
			return
		}
		defer func() {
			if err := r.Body.Close(); err != nil {
				errors.New(errors.Internal, err, "r.Body.Close").Write(w)
				return
			}
		}()
	}

	if httpReq.RefreshToken == "" {
		errors.New(errors.Request, nil, "req.RefreshToken", "refresh token cookie required").Write(w)
		return
	}
	log.Printf("Refresh Token: %s", httpReq.RefreshToken)

	authService, err := grpcclients.NewGRPCAuthService(h.authURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCAuthService").Write(w)
		return
	}
	defer authService.Close()

	pbReq := httpReq.ToProto()
	pbRes, err := authService.Client.RenewAccessToken(ctx, pbReq)
	if err != nil {
		errors.New(errors.Authorization, nil, "authService.Client.RenewAccessToken").Write(w)
		return
	}
	// Creating HTTP response to send back to the frontend client
	tokenPair := pbRes.GetTokenPair()
	accessClaims := tokenPair.GetAccessToken().GetClaims()
	refreshClaims := tokenPair.GetRefreshToken().GetClaims()

	renewRes := &domain.LoginResponse{
		UserID:         accessClaims.GetUserId(),
		Username:       accessClaims.GetUsername(),
		UserEmail:      accessClaims.GetUserEmail(),
		AccessToken:    tokenPair.GetAccessToken().GetToken(),
		RefreshToken:   tokenPair.GetRefreshToken().GetToken(),
		AccessExpirey:  accessClaims.Exp.AsTime(),
		RefreshExpirey: refreshClaims.Exp.AsTime(),
	}

	// setRefreshCookie(w, tokenPair.GetRefreshToken().GetToken(), time.Until(refreshClaims.Exp.AsTime()))
	httpRes := contracts.APIResponse{Data: renewRes}
	log.Printf("Sending response to client with access token: %s", renewRes.AccessToken)
	if err := jsn.WriteJSON(w, &httpRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}
