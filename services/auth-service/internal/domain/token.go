package domain

import (
	"github.com/golang-jwt/jwt/v5"
	pb "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
	"google.golang.org/protobuf/types/known/timestamppb"
)

type UserClaims struct {
	UserID    string `json:"user_id"`
	UserEmail string `json:"user_email"`
	Username  string `json:"username"`
	Role      string `json:"role"`
	jwt.RegisteredClaims
}

func (u *UserClaims) ToProto() *pb.UserClaims {
	claims := &pb.UserClaims{
		UserId:    u.UserID,
		Username:  u.Username,
		UserEmail: u.UserEmail,
		Role:      u.Role,
		Jit:       u.ID,
		Sub:       u.Subject,
		Iat:       timestamppb.New(u.IssuedAt.Time),
		Exp:       timestamppb.New(u.ExpiresAt.Time),
	}

	if len(u.Audience) > 0 {
		claims.Aud = u.Audience[0]
	}
	if u.Issuer != "" {
		claims.Iss = u.Issuer
	}

	return claims
}

func (u *UserClaims) ToResponse() *pb.ClaimsResponse {
	return &pb.ClaimsResponse{
		AccessClaims: u.ToProto(),
	}
}

type TokenPair struct {
	AccessToken  *Token `json:"access_token"`
	RefreshToken *Token `json:"refresh_token"`
	PutReqURL    string `json:"put_req_url,omitempty"`
}

type Token struct {
	Token  string      `json:"token"`
	Claims *UserClaims `json:"claims"`
}

func (t *Token) ToProto() *pb.Token {
	return &pb.Token{
		Token:  t.Token,
		Claims: t.Claims.ToProto(),
	}
}

func (tp *TokenPair) ToProto() *pb.TokenPair {
	return &pb.TokenPair{
		AccessToken: &pb.Token{
			Token:  tp.AccessToken.Token,
			Claims: tp.AccessToken.Claims.ToProto(),
		},
		RefreshToken: &pb.Token{
			Token:  tp.RefreshToken.Token,
			Claims: tp.RefreshToken.Claims.ToProto(),
		},
	}
}

type JWTActions interface {
	CreateTokenPair(id, username, email, role string) (*TokenPair, error)
	VerifyToken(tokenStr string) (*UserClaims, error)
}
