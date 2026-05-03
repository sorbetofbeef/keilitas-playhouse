// Package utils
package utils

import (
	"fmt"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"golang.org/x/crypto/bcrypt"
)

func HashPassword(password string) (string, error) {
	if password == "" {
		return "", fmt.Errorf("password is required")
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", errors.New(errors.Encoding, err, "bcrypt.GenerateFromPassword")
	}
	return string(hashedPassword), nil
}

func ComparePassword(password, hashedPassword string) error {
	if err := bcrypt.CompareHashAndPassword([]byte(hashedPassword), []byte(password)); err != nil {
		return errors.New(errors.Authorization, err, "bcrypt.CompareHashAndPassword")
	}
	return nil
}
