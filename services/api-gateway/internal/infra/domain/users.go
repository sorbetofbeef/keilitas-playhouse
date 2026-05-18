package domain

import (
	"net/http"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
)

type UserModel struct {
	ID           string             `json:"id"`
	Email        string             `json:"email,omitempty"`
	Username     string             `json:"username,omitempty"`
	AboutMe      string             `json:"about_me,omitempty"`
	AvatarConfig *Details           `json:"avatar_config,omitempty"`
	Role         contracts.UserRole `json:"role,omitempty"`
	CreatedAt    time.Time          `json:"created_at"`
	UpdatedAt    time.Time          `json:"updated_at"`
}

type DefaultAvatarRequest struct {
	ID  string `json:"id"`
	Alt string `json:"alt"`
}

type UpdateUserRequest struct {
	ID         string             `json:"id"`
	Email      string             `json:"email"`
	Username   string             `json:"username"`
	AboutMe    string             `json:"about_me"`
	Filename   string             `json:"filename"`
	IsPortrait bool               `json:"is_portrait"`
	Role       contracts.UserRole `json:"role"`
}

type UpdateResponse struct {
	UserID        string    `json:"user_id"`
	Username      string    `json:"username"`
	UserEmail     string    `json:"user_email"`
	UserRole      string    `json:"user_role"`
	AccessToken   string    `json:"access_token"`
	AccessExpirey time.Time `json:"access_expirey"`
	UploadURL     string    `json:"upload_url"`
}

func (req *UpdateUserRequest) ToProto() *pbu.UpdateRequest {
	user := &pbu.UpdateRequest{
		Id:       req.ID,
		Username: req.Username,
		Email:    req.Email,
		AboutMe:  req.AboutMe,
	}

	if req.Filename != "" {
		avatarOpts := &pbu.AvatarOpts{
			IsPortrait: req.IsPortrait,
			Filename:   req.Filename,
		}
		user.AvatarOpts = avatarOpts
	} else {
		user.AvatarOpts = &pbu.AvatarOpts{
			Filename:   "",
			IsPortrait: false,
		}
	}
	return user
}

func (v *Varient) ToAvatarProto() *pbu.Config {
	return &pbu.Config{
		Alt:  v.Alt,
		Path: v.Path,
		Res:  &pbu.Res{X: v.Res[0], Y: v.Res[1]},
	}
}

func (d *Details) ToAvatarProto() *pbu.AvatarConfig {
	aConfig := make(map[string]*pbu.Config, len(d.Varients))
	for size, config := range d.Varients {
		aConfig[size] = config.ToAvatarProto()
	}
	return &pbu.AvatarConfig{
		Filename:   d.Filename,
		IsPortrait: d.IsPortrait,
		Config:     aConfig,
	}
}

type UserAdapter interface {
	GetUserURL() string
	UpdateUser(w http.ResponseWriter, r *http.Request)
	FetchUser(w http.ResponseWriter, r *http.Request)
	FetchAccountSettings(w http.ResponseWriter, r *http.Request)
	UpdateAccountSettings(w http.ResponseWriter, r *http.Request)
}
