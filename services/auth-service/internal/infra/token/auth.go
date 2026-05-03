package token

import "time"

type AuthConfig struct {
	CookiePath    string        `json:"cookie_path"`
	CookieDomain  string        `json:"cookie_domain"`
	CookieName    string        `json:"cookie_name"`
	JWTSecret     string        `json:"jwt_secret"`
	JWTIssuer     string        `json:"jwt_issuer"`
	JWTAudience   []string      `json:"jwt_audience"`
	TokenExpiry   time.Duration `json:"token_expiry"`
	RefreshExpiry time.Duration `json:"refresh_expiry"`
}

func NewAuthConfig(secretKey, cookieDomain string) *AuthConfig {
	return &AuthConfig{
		CookiePath:    "/",
		CookieDomain:  cookieDomain,
		CookieName:    "refresh_token",
		JWTSecret:     secretKey,
		JWTIssuer:     "keilitas-playhouse",
		JWTAudience:   []string{"keilitas-playhouse.com"},
		TokenExpiry:   5 * time.Minute,
		RefreshExpiry: 72 * time.Hour,
	}
}
