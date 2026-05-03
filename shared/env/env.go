/*
Package env provides a simple way to get environment variables.
*/
package env

import (
	"log"
	"os"
	"strconv"
)

func GetString(key, fallback string) string {
	val, ok := os.LookupEnv(key)
	if !ok {
		log.Printf("Using fallback: %s", fallback)
		return fallback
	}

	return val
}

func GetInt(key string, fallback int) int {
	val, ok := os.LookupEnv(key)
	if !ok {
		log.Printf("Using fallback: %d", fallback)
		return fallback
	}

	valAsInt, err := strconv.Atoi(val)
	if err != nil {
		log.Printf("Error converting string to integer\nUsing fallback: %d", fallback)
		return fallback
	}

	return valAsInt
}

func GetBool(key string, fallback bool) bool {
	val, ok := os.LookupEnv(key)
	if !ok {
		log.Printf("Using fallback: %t", fallback)
		return fallback
	}

	boolVal, err := strconv.ParseBool(val)
	if err != nil {
		log.Printf("Error parsing bool value\nUsing fallback: %t", fallback)
		return fallback
	}

	return boolVal
}
