package main

import (
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
)

type ConfigItem struct {
	Alt  string   `json:"alt"`
	Path string   `json:"path"`
	Res  [2]int32 `json:"res"`
}

type ImageConfig struct {
	IsPortrait bool                   `json:"is_portrait,omitempty"`
	Filename   string                 `json:"filename,omitempty"`
	Config     map[string]*ConfigItem `json:"config,omitempty"`
}

type ImageConfigModel struct {
	ID         string                 `json:"id,omitempty"`
	IsPortrait bool                   `json:"is_portrait,omitempty"`
	OwnerID    string                 `json:"owner_id,omitempty"`
	Filename   string                 `json:"filename,omitempty"`
	Config     map[string]*ConfigItem `json:"config,omitempty"`
}

type UserModel struct {
	ID           string             `json:"id"`
	Email        string             `json:"email,omitempty"`
	Username     string             `json:"username,omitempty"`
	AboutMe      string             `json:"about_me,omitempty"`
	AvatarConfig *ImageConfig       `json:"avatar_config,omitempty"`
	Role         contracts.UserRole `json:"role,omitempty"`
	CreatedAt    time.Time          `json:"created_at"`
	UpdatedAt    time.Time          `json:"updated_at"`
}

type ImageModel struct {
	ID          string       `json:"id"`
	OwnerID     string       `json:"owner_id,omitempty"`
	Title       string       `json:"title,omitempty"`
	Description string       `json:"description,omitempty"`
	Config      *ImageConfig `json:"config,omitempty"`
	CreatedAt   time.Time    `json:"created_at"`
	UpdatedAt   time.Time    `json:"updated_at"`
}

// REQUESTS FROM FRONTEND
type DefaultAvatarRequest struct {
	ID  string `json:"id"`
	Alt string `json:"alt"`
}

type UpdateImageRequest struct {
	ID          string `json:"id"`
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
}

type ImageOpts struct {
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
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

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type DeleteImageRequest struct {
	ID string `json:"id"`
}

type OwnerIDImagesRequest struct {
	OwnerID string `json:"owner_id"`
}

type RegisterRequest struct {
	Email           string             `json:"email"`
	Username        string             `json:"username"`
	Password        string             `json:"password"`
	ConfirmPassword string             `json:"confirm_password"`
	Role            contracts.UserRole `json:"role"`
}

type NewImageRequest struct {
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Filename    string `json:"filename"`
	IsPortrait  bool   `json:"is_portrait"`
}

type RenewTokenRequest struct {
	RefreshToken string        `json:"refresh_token"`
	Expirey      time.Duration `json:"expirey"`
}

type FetchImageRequest struct {
	ID string `json:"id"`
}

// RESPONSES FROM SERVER
type DeleteImageResponse struct {
	Filename string `json:"filename"`
}

type LoginResponse struct {
	UserID        string    `json:"user_id"`
	Username      string    `json:"username"`
	UserEmail     string    `json:"user_email"`
	UserRole      string    `json:"user_role"`
	AccessToken   string    `json:"access_token"`
	AccessExpirey time.Time `json:"access_expirey"`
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

type NewImageResponse struct {
	ID        string    `json:"id"`
	OwnerID   string    `json:"owner_id"`
	Filename  string    `json:"filename"`
	UploadURL string    `json:"upload_url"`
	CreatedAt time.Time `json:"created_at"`
}

// PROTOBUF TRANSFORMS
// UpdateImageRequest
func (req *UpdateImageRequest) ToProto() *pbi.UpdateImageRequest {
	return &pbi.UpdateImageRequest{
		Id:          req.ID,
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
	}
}

// UpdateUserRequest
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

// OwnerIDImageRequest
func (req *OwnerIDImagesRequest) ToProto() *pbi.OwnerIDRequest {
	return &pbi.OwnerIDRequest{
		OwnerId: req.OwnerID,
	}
}

// NewImageRequest
func (req *NewImageRequest) ToProto() *pbi.CreateImageRequest {
	return &pbi.CreateImageRequest{
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
		ImageOpts: &pbi.ImageOpts{
			Filename:   req.Filename,
			IsPortrait: req.IsPortrait,
		},
	}
}

// LoginRequest
func (req *LoginRequest) ToProto() *pba.LoginRequest {
	return &pba.LoginRequest{
		Email:    req.Email,
		Password: req.Password,
	}
}

// RegisterRequest
func (r *RegisterRequest) ToProto() *pba.RegisterRequest {
	return &pba.RegisterRequest{
		Username: r.Username,
		Email:    r.Email,
		Password: r.Password,
		Role:     string(r.Role),
	}
}

// RenewTokenRequest
func (ren *RenewTokenRequest) ToProto() *pba.RenewRequest {
	return &pba.RenewRequest{
		RefreshToken: ren.RefreshToken,
	}
}

// DeleteImageRequest
func (req *DeleteImageRequest) ToProto() *pbi.DeleteImageRequest {
	return &pbi.DeleteImageRequest{
		Id: req.ID,
	}
}

// ImageConfigModel
func (c *ImageConfigModel) ToAuthProto() *pbu.AvatarOpts {
	return &pbu.AvatarOpts{
		Filename:   c.Filename,
		IsPortrait: c.IsPortrait,
	}
}

func (ci *ConfigItem) ToImageProto() *pbi.Config {
	return &pbi.Config{
		Alt:  ci.Alt,
		Path: ci.Path,
		Res:  &pbi.Res{X: ci.Res[0], Y: ci.Res[1]},
	}
}

func (ci *ConfigItem) ToUserProto() *pbu.Config {
	return &pbu.Config{
		Alt:  ci.Alt,
		Path: ci.Path,
		Res:  &pbu.Res{X: ci.Res[0], Y: ci.Res[1]},
	}
}

func (c *ImageConfigModel) ToImageProto() *pbi.ImageConfig {
	iConfig := make(map[string]*pbi.Config, len(c.Config))
	for size, config := range c.Config {
		iConfig[size] = config.ToImageProto()
	}
	return &pbi.ImageConfig{
		Filename:   c.Filename,
		IsPortrait: c.IsPortrait,
		Config:     iConfig,
	}
}

func (c *ImageConfigModel) ToUserProto() *pbu.AvatarConfig {
	aConfig := make(map[string]*pbu.Config, len(c.Config))
	for size, config := range c.Config {
		aConfig[size] = config.ToUserProto()
	}
	return &pbu.AvatarConfig{
		Filename:   c.Filename,
		IsPortrait: c.IsPortrait,
		Config:     aConfig,
	}
}

func (f *FetchImageRequest) ToProto() *pbi.IDRequest {
	return &pbi.IDRequest{
		Id: f.ID,
	}
}
