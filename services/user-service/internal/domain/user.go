// Package domain
package domain

import (
	"context"

	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/protobuf/types/known/timestamppb"
)

type CreateUserRequest struct {
	ID           bson.ObjectID `json:"id" bson:"_id"`
	Email        string        `json:"email" bson:"email"`
	Username     string        `json:"username" bson:"username"`
	AvatarConfig *AvatarConfig `json:"avatar_config" bson:"avatar_config"`
	CreatedAt    bson.DateTime `json:"created_at" bson:"created_at"`
	UpdatedAt    bson.DateTime `json:"updated_at" bson:"updated_at"`
}

type CreateUserResponse struct {
	ID        bson.ObjectID  `json:"id" bson:"_id"`
	Email     string         `json:"email" bson:"email"`
	Username  string         `json:"username" bson:"username"`
	Role      types.UserRole `json:"role" bson:"role"`
	CreatedAt bson.DateTime  `json:"created_at" bson:"created_at"`
}

type UserModel struct {
	ID           bson.ObjectID `json:"id" bson:"_id"`
	Email        string        `json:"email" bson:"email"`
	Username     string        `json:"username" bson:"username"`
	AboutMe      string        `json:"about_me" bson:"about_me"`
	AvatarConfig *AvatarConfig `json:"avatar_config" bson:"avatar_config"`
	CreatedAt    bson.DateTime `json:"created_at" bson:"created_at"`
	UpdatedAt    bson.DateTime `json:"updated_at" bson:"updated_at"`
}

func (m *UserModel) ToProto() *pbu.User {
	pbUser := &pbu.User{
		Id:           m.ID.Hex(),
		Username:     m.Username,
		Email:        m.Email,
		AboutMe:      m.AboutMe,
		AvatarConfig: m.AvatarConfig.ToProto(),
		CreatedAt:    timestamppb.New(m.CreatedAt.Time()),
		UpdatedAt:    timestamppb.New(m.UpdatedAt.Time()),
	}

	return pbUser
}

type UpdateUserResponse struct {
	User      *UserModel `json:"user"`
	UploadURL string     `json:"upload_url"`
}

type UserRepo interface {
	InsertUser(ctx context.Context, user *UserModel) (*UserModel, error)
	SelectAllUsers(ctx context.Context) ([]*UserModel, error)
	SelectUserByEmail(ctx context.Context, email string) (*UserModel, error)
	SelectUserByID(ctx context.Context, id bson.ObjectID) (*UserModel, error)
	UpdateUser(ctx context.Context, user *UserModel) (*UserModel, error)
	UpdateUserAvatar(ctx context.Context, config *AvatarConfig) (*UserModel, error)
}

type UserService interface {
	CreateUser(ctx context.Context, req *CreateUserRequest) (*UserModel, error)
	FetchUserByID(ctx context.Context, id bson.ObjectID) (*UserModel, error)
	FetchUserByEmail(ctx context.Context, email string) (*UserModel, error)
	FetchAllUsers(ctx context.Context) ([]*UserModel, error)
	UpdateUser(ctx context.Context, user *UserModel) (*UpdateUserResponse, error)
	UpdateProcessedAvatar(ctx context.Context, config *AvatarConfig) (*UserModel, error)
}
