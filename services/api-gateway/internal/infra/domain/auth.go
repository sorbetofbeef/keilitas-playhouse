package domain

import (
	"net/http"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
)

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type RegisterRequest struct {
	Email           string             `json:"email"`
	Username        string             `json:"username"`
	Password        string             `json:"password"`
	ConfirmPassword string             `json:"confirm_password"`
	Role            contracts.UserRole `json:"role"`
}

type RenewTokenRequest struct {
	RefreshToken string `json:"refresh_token"`
	// RefreshExpirey time.Duration `json:"refresh_expirey"`
}

// RESPONSES FROM SERVER

type LoginResponse struct {
	UserID         string    `json:"user_id"`
	Username       string    `json:"username"`
	UserEmail      string    `json:"user_email"`
	UserRole       string    `json:"user_role"`
	AccessToken    string    `json:"access_token"`
	RefreshToken   string    `json:"refresh_token"`
	AccessExpirey  time.Time `json:"access_expirey"`
	RefreshExpirey time.Time `json:"refresh_expirey"`
}

// ToProto - LoginRequest
func (req *LoginRequest) ToProto() *pba.LoginRequest {
	return &pba.LoginRequest{
		Email:    req.Email,
		Password: req.Password,
	}
}

// ToProto - RegisterRequest
func (r *RegisterRequest) ToProto() *pba.RegisterRequest {
	return &pba.RegisterRequest{
		Username: r.Username,
		Email:    r.Email,
		Password: r.Password,
		Role:     string(r.Role),
	}
}

// ToProto - RenewTokenRequest
func (ren *RenewTokenRequest) ToProto() *pba.RenewRequest {
	return &pba.RenewRequest{
		RefreshToken: ren.RefreshToken,
	}
}

type AuthAdapter interface {
	GetAuthURL() string
	RegisterUser(w http.ResponseWriter, r *http.Request)
	LoginUser(w http.ResponseWriter, r *http.Request)
	LogoutUser(w http.ResponseWriter, r *http.Request)
	RenewAccessToken(w http.ResponseWriter, r *http.Request)
	DeleteUser(w http.ResponseWriter, r *http.Request)
}
