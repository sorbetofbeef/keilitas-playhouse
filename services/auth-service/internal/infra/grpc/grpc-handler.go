package grpc

import (
	"context"
	"log"

	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/infra/events"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type authgRPCHandler struct {
	pba.UnimplementedAuthServiceServer
	cloud     *cloud.Cloud
	service   domain.AuthService
	publisher *events.UserEventPublisher
}

func NewGRPCHandler(server *grpc.Server, cloud *cloud.Cloud, publisher *events.UserEventPublisher, service domain.AuthService) *authgRPCHandler {
	handler := authgRPCHandler{
		cloud:     cloud,
		service:   service,
		publisher: publisher,
	}

	pba.RegisterAuthServiceServer(server, &handler)
	return &handler
}

func (h *authgRPCHandler) RegisterUser(ctx context.Context, req *pba.RegisterRequest) (*pba.TokenResponse, error) {
	userEmail := req.GetEmail()
	userUsername := req.GetUsername()
	userPassword := req.GetPassword()
	userRole := req.GetRole()

	res, err := h.service.RegisterUser(ctx, &domain.RegisterRequest{
		Email:    userEmail,
		Username: userUsername,
		Password: userPassword,
		Role:     userRole,
	})
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to register user: %v", err)
	}

	gRPCRes := res.ToProto()

	if err := h.publisher.PublishUserRegistered(ctx, gRPCRes); err != nil {
		return nil, status.Errorf(codes.Internal, "failed to register user: %v", err)
	}

	return gRPCRes, nil
}

func (h *authgRPCHandler) LoginUser(ctx context.Context, req *pba.LoginRequest) (*pba.TokenResponse, error) {
	userEmail := req.GetEmail()
	userPassword := req.GetPassword()

	log.Printf("Logging in user: %s", userEmail)
	httpRes, err := h.service.LoginUser(ctx, &domain.LoginRequest{
		Email:    userEmail,
		Password: userPassword,
	})
	if err != nil {
		return nil, status.Errorf(codes.InvalidArgument, "failed to login user: %v", err)
	}

	gRPCRes := httpRes.ToProto()

	if err := h.publisher.PublishUserLoggedIn(ctx, gRPCRes); err != nil {
		return nil, err
	}

	return gRPCRes, nil
}

func (h *authgRPCHandler) VerifyAccessToken(ctx context.Context, req *pba.VerifyRequest) (*pba.ClaimsResponse, error) {
	claims, err := h.service.VerifyAccessToken(ctx, req.GetAccessToken())
	if err != nil {
		return nil, status.Errorf(codes.Unauthenticated, "failed to failed to verify access token: %v", err)
	}

	pbUserClaims := claims.ToResponse()
	return pbUserClaims, nil
}

func (h *authgRPCHandler) RenewAccessToken(ctx context.Context, req *pba.RenewRequest) (*pba.TokenResponse, error) {
	log.Printf("RenewAccessToken gRPC handle hit with refresh token: %s", req.GetRefreshToken())
	tokenPair, err := h.service.RenewAccessToken(ctx, req.GetRefreshToken())
	if err != nil {
		return nil, status.Errorf(codes.Unauthenticated, "failed to renew access token: %v", err)
	}

	pbTokensPair := tokenPair.ToProto()
	httpRes := pba.TokenResponse{
		TokenPair: pbTokensPair,
	}
	return &httpRes, nil
}
