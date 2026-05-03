package db

import (
	"context"
	"log"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)

func NewPostgresDB(ctx context.Context) (*pgxpool.Pool, error) {
	log.Printf("Connecting to PostgreSQL database...\n")
	pool, err := pgxpool.New(ctx, os.Getenv("PG_DATABASE"))
	if err != nil {
		log.Printf("Connection to PostgreSQL database failed!\n")
		return nil, err
	}
	log.Printf("Connection to PostgreSQL database established!\n")

	return pool, nil
}
