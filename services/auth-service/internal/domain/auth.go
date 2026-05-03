package domain

import (
	"context"

	pb "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type RegisterRequest struct {
	Email    string `json:"email"`
	Username string `json:"username"`
	Password string `json:"password"`
	Role     string `json:"role"`
}

type AuthUser struct {
	UserID       bson.ObjectID `json:"user_id,omitempty" bson:"_id,omitempty"`
	Username     string        `json:"username,omitempty" bson:"username"`
	UserEmail    string        `json:"user_email,omitempty" bson:"user_email"`
	PasswordHash string        `json:"password_hash,omitempty" bson:"password_hash"`
	Role         string        `json:"role,omitempty" bson:"role"`
	CreatedAt    bson.DateTime `json:"created_at" bson:"created_at"`
	UpdatedAt    bson.DateTime `json:"updated_at" bson:"updated_at"`
}

type AvatarOptions struct {
	Filename   string            `json:"filename"`
	IsPortrait bool              `json:"is_portrait"`
	Anchor     types.ImageAnchor `json:"anchor"`
}

type UpdateRequest struct {
	UserID     bson.ObjectID  `json:"user_id" bson:"_id"`
	Username   string         `json:"username" bson:"username"`
	UserEmail  string         `json:"user_email" bson:"user_email"`
	AboutMe    string         `json:"about_me" bson:"-"`
	AvatarOpts *AvatarOptions `json:"avatar_opts" bson:"-"`
}

type LoginRequest struct {
	Email    string `json:"email" bson:"user_email"`
	Password string `json:"password"`
}

type LoginResponse struct {
	TokenPair *TokenPair `json:"token_pair"`
}

func (res *LoginResponse) ToProto() *pb.TokenResponse {
	return &pb.TokenResponse{
		TokenPair: res.TokenPair.ToProto(),
	}
}

type AuthRepo interface {
	InsertUser(ctx context.Context, user *AuthUser) (*AuthUser, error)
	SelectUserByEmail(ctx context.Context, email string) (*AuthUser, error)
	SelectUser(ctx context.Context, id bson.ObjectID) (*AuthUser, error)
	UpdateUser(ctx context.Context, authUser *AuthUser) (*AuthUser, error)
	SelectAllUsers(ctx context.Context) ([]*AuthUser, error)
}

type AuthService interface {
	LoginUser(ctx context.Context, req *LoginRequest) (*LoginResponse, error)
	RegisterUser(ctx context.Context, req *RegisterRequest) (*LoginResponse, error)
	UpdateAuth(ctx context.Context, req *AuthUser) (*AuthUser, error)
	VerifyAccessToken(ctx context.Context, accessToken string) (*UserClaims, error)
	RenewAccessToken(ctx context.Context, refreshToken string) (*TokenPair, error)
}
