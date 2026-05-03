package service

import (
	"context"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/utils"
	errs "github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type service struct {
	repo domain.AuthRepo
	jwt  domain.JWTActions
}

func NewService(repo domain.AuthRepo, jwt domain.JWTActions) *service {
	return &service{
		repo: repo,
		jwt:  jwt,
	}
}

func (s *service) RegisterUser(ctx context.Context, req *domain.RegisterRequest) (*domain.LoginResponse, error) {
	passwordHash, err := utils.HashPassword(req.Password)
	if err != nil {
		return nil, errs.New(errs.Authorization, err, "utils.HashPassword")
	}

	user := &domain.AuthUser{
		Username:     req.Username,
		UserEmail:    req.Email,
		PasswordHash: passwordHash,
		Role:         req.Role,
	}

	user, err = s.repo.InsertUser(ctx, user)
	if err != nil {
		return nil, errs.New(errs.Database, err, "s.repo.InsertUser")
	}

	tokenPair, err := s.jwt.CreateTokenPair(user.UserID.Hex(), user.Username, user.UserEmail, user.Role)
	if err != nil {
		return nil, errs.New(errs.Token, err, "s.jwt.CreateTokenPair")
	}

	loginUser := domain.LoginResponse{
		TokenPair: tokenPair,
	}

	return &loginUser, nil
}

func (s *service) LoginUser(ctx context.Context, req *domain.LoginRequest) (*domain.LoginResponse, error) {
	user, err := s.repo.SelectUserByEmail(ctx, req.Email)
	if err != nil {
		// return nil, fmt.Errorf("failed to fetch user: %w", err)
		return nil, errs.New(errs.Database, err, "s.repo.SelectUserByEmail")
	}

	if err := utils.ComparePassword(req.Password, user.PasswordHash); err != nil {
		return nil, errs.New(errs.Authentication, err, "utils.ComparePassword")
	}

	tokenPair, err := s.jwt.CreateTokenPair(user.UserID.Hex(), user.Username, user.UserEmail, user.Role)
	if err != nil {
		return nil, errs.New(errs.Token, err, "s.jwt.CreateTokenPair")
	}

	loginUser := domain.LoginResponse{
		TokenPair: tokenPair,
	}
	return &loginUser, nil
}

func (s *service) VerifyAccessToken(ctx context.Context, accessToken string) (*domain.UserClaims, error) {
	claims, err := s.jwt.VerifyToken(accessToken)
	if err != nil {
		return nil, errs.New(errs.Access, err, "s.jwt.VerifyToken")
	}
	id, err := bson.ObjectIDFromHex(claims.UserID)
	if err != nil {
		return nil, errs.New(errs.Encoding, err, "bson.ObjectIDFromHex")
	}
	user, err := s.repo.SelectUser(ctx, id)
	if err != nil {
		return nil, errs.New(errs.Database, err, "s.repo.SelectUser")
	}
	if user.UserEmail != claims.UserEmail {
		return nil, errs.New(errs.Authentication, nil, "claims.UserEmail")
	}

	return claims, nil
}

func (s *service) RenewAccessToken(ctx context.Context, refreshToken string) (*domain.TokenPair, error) {
	claims, err := s.jwt.VerifyToken(refreshToken)
	if err != nil {
		return nil, errs.New(errs.Authorization, err, "s.jwt.VerifyToken")
	}

	tokenPair, err := s.jwt.CreateTokenPair(claims.UserID, claims.Username, claims.UserEmail, claims.Role)
	if err != nil {
		return nil, errs.New(errs.Token, err, "s.jwt.CreateTokenPair")
	}

	return tokenPair, nil
}

func (s *service) UpdateAuth(ctx context.Context, req *domain.AuthUser) (*domain.AuthUser, error) {
	authUser, err := s.repo.SelectUser(ctx, req.UserID)
	if err != nil {
		return nil, errs.New(errs.Database, err, "s.repo.SelectUser")
	}

	authUser.Username = req.Username
	authUser.UserEmail = req.UserEmail
	authUser.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	authUser, err = s.repo.UpdateUser(ctx, authUser)
	if err != nil {
		return nil, errs.New(errs.Database, err, "s.repo.UpdateUser")
	}

	return authUser, nil
}
