package repo

import (
	"context"
	"fmt"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
)

type mongoRepo struct {
	db      *mongo.Database
	timeout time.Duration
}

func NewMongoRepo(db *mongo.Database) *mongoRepo {
	return &mongoRepo{
		db:      db,
		timeout: 3 * time.Second,
	}
}

func (m *mongoRepo) InsertUser(ctx context.Context, user *domain.AuthUser) (*domain.AuthUser, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()
	user.CreatedAt = bson.NewDateTimeFromTime(time.Now())
	user.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	result, err := m.db.Collection(db.AuthCollection).InsertOne(ctx, user)
	if err != nil {
		return nil, fmt.Errorf("failed to insert user document into users collection: %w", err)
	}

	var ok bool
	user.UserID, ok = result.InsertedID.(bson.ObjectID)
	if !ok {
		return nil, fmt.Errorf("ObjectID type could not be assertd")
	}

	return user, nil
}

func (m *mongoRepo) SelectUser(ctx context.Context, id bson.ObjectID) (*domain.AuthUser, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}

	result := m.db.Collection(db.AuthCollection).FindOne(ctx, filter)

	var user domain.AuthUser
	err := result.Decode(&user)
	if err != nil {
		return nil, err
	}

	return &user, nil
}

func (m *mongoRepo) SelectAllUsers(ctx context.Context) ([]*domain.AuthUser, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{}

	cursor, err := m.db.Collection(db.AuthCollection).Find(ctx, filter)
	if err != nil {
		return nil, err
	}

	users := []*domain.AuthUser{}
	err = cursor.All(ctx, &users)
	if err != nil {
		return nil, err
	}

	return users, nil
}

func (m *mongoRepo) SelectUserByEmail(ctx context.Context, email string) (*domain.AuthUser, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "user_email", Value: email}}

	result := m.db.Collection(db.AuthCollection).FindOne(ctx, filter)

	var user domain.AuthUser
	err := result.Decode(&user)
	if err != nil {
		return nil, err
	}

	return &user, nil
}

func (m *mongoRepo) UpdateUser(ctx context.Context, user *domain.AuthUser) (*domain.AuthUser, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	user.UpdatedAt = bson.NewDateTimeFromTime(time.Now())
	filter := bson.D{{Key: "_id", Value: user.UserID}}

	result, err := m.db.Collection(db.AuthCollection).ReplaceOne(ctx, filter, user)
	if err != nil {
		return nil, fmt.Errorf("failed to update user document: %w", err)
	}

	var ok bool
	user.UserID, ok = result.UpsertedID.(bson.ObjectID)
	if !ok {
		return nil, fmt.Errorf("ObjectID type could not be assertd")
	}

	return user, nil
}
