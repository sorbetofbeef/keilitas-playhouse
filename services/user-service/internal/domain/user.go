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
	ID           bson.ObjectID  `json:"id" bson:"_id"`
	Email        string         `json:"email" bson:"email"`
	Username     string         `json:"username" bson:"username"`
	AboutMe      string         `json:"about_me" bson:"about_me"`
	AvatarConfig *types.Details `json:"avatar_config" bson:"avatar_config"`
	CreatedAt    bson.DateTime  `json:"created_at" bson:"created_at"`
	UpdatedAt    bson.DateTime  `json:"updated_at" bson:"updated_at"`
}

func (m *UserModel) ToProto() *pbu.User {
	pbUser := &pbu.User{
		Id:        m.ID.Hex(),
		Username:  m.Username,
		Email:     m.Email,
		AboutMe:   m.AboutMe,
		CreatedAt: timestamppb.New(m.CreatedAt.Time()),
		UpdatedAt: timestamppb.New(m.UpdatedAt.Time()),
	}

	avatarConfig := pbu.AvatarConfig{
		Filename:   m.AvatarConfig.Filename,
		IsPortrait: m.AvatarConfig.IsPortrait,
	}

	configs := m.AvatarConfig.Varients
	if configs != nil {
		config := make(map[string]*pbu.Config, len(configs))
		for size, conf := range configs {
			config[size] = &pbu.Config{
				Alt:  conf.Alt,
				Path: conf.Path,
				Res: &pbu.Res{
					X: conf.Res[0],
					Y: conf.Res[1],
				},
			}
		}
		avatarConfig.Config = config
	} else {
		avatarConfig.Config = nil
	}
	pbUser.AvatarConfig = &avatarConfig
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
