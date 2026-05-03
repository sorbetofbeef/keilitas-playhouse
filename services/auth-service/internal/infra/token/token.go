// Package token
package token

import (
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type JWTGenerator struct {
	Issuer        string
	Audience      jwt.ClaimStrings
	Secret        string
	TokenExpiry   time.Duration
	RefreshExpiry time.Duration
}

func NewJWTGenerator(secretKey, iss string, aud []string, tokenExp, refreshExp time.Duration) *JWTGenerator {
	return &JWTGenerator{
		Issuer:        iss,
		Audience:      jwt.ClaimStrings(aud),
		Secret:        secretKey,
		TokenExpiry:   tokenExp,
		RefreshExpiry: refreshExp,
	}
}

func NewUserClaims(id, username, email, role string, duration time.Duration, args ...any) *domain.UserClaims {
	claims := &domain.UserClaims{
		UserID:    id,
		UserEmail: email,
		Username:  username,
		Role:      role,
		RegisteredClaims: jwt.RegisteredClaims{
			ID:        id,
			Subject:   email,
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(duration)),
		},
	}

	if len(args) > 0 {
		for _, arg := range args {
			switch value := arg.(type) {
			case string:
				claims.Issuer = value
			case jwt.ClaimStrings:
				claims.Audience = value
			}
		}
	}

	return claims
}

func (j *JWTGenerator) CreateTokenPair(id, username, email, role string) (*domain.TokenPair, error) {
	// tokenID := strconv.FormatInt(time.Now().Unix(), 10)
	accessClaims := NewUserClaims(id, username, email, role, j.TokenExpiry, j.Issuer, j.Audience)
	refreshClaims := NewUserClaims(id, username, email, role, j.RefreshExpiry)

	accessToken := jwt.NewWithClaims(jwt.SigningMethodHS256, accessClaims)
	refreshToken := jwt.NewWithClaims(jwt.SigningMethodHS256, refreshClaims)

	accessTokenStr, err := accessToken.SignedString([]byte(j.Secret))
	if err != nil {
		return nil, errors.New(errors.Token, err, "accessToken.SignedString")
	}
	refreshTokenStr, err := refreshToken.SignedString([]byte(j.Secret))
	if err != nil {
		return nil, errors.New(errors.Token, err, "refreshToken.SignedString")
	}

	tokenPair := domain.TokenPair{
		AccessToken: &domain.Token{
			Token:  accessTokenStr,
			Claims: accessClaims,
		},
		RefreshToken: &domain.Token{
			Token:  refreshTokenStr,
			Claims: refreshClaims,
		},
	}

	return &tokenPair, nil
}

func (j *JWTGenerator) VerifyToken(tokenStr string) (*domain.UserClaims, error) {
	token, err := jwt.ParseWithClaims(tokenStr, &domain.UserClaims{}, func(token *jwt.Token) (any, error) {
		// verify the signing method
		_, ok := token.Method.(*jwt.SigningMethodHMAC)
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "token.Method")
		}

		return []byte(j.Secret), nil
	})
	if err != nil {
		return nil, errors.New(errors.Token, err, "jwt.ParseWithClaims(func(){}")
	}

	claims, ok := token.Claims.(*domain.UserClaims)
	if !ok {
		return nil, errors.New(errors.NotFound, nil, "token.Claims")
	}

	return claims, nil
}
