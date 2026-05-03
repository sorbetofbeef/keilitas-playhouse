package repo

import (
	"context"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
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

func (m *mongoRepo) InsertUser(ctx context.Context, user *domain.UserModel) (*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()
	user.CreatedAt = bson.NewDateTimeFromTime(time.Now())
	user.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	result, err := m.db.Collection(db.UsersCollection).InsertOne(ctx, user)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.InsertOne", "failed to create new user")
	}

	var ok bool
	user.ID, ok = result.InsertedID.(bson.ObjectID)
	if !ok {
		return nil, errors.New(errors.Database, err, "result.InsertedID")
	}

	return user, nil
}

func (m *mongoRepo) SelectUserByID(ctx context.Context, id bson.ObjectID) (*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}

	result := m.db.Collection(db.UsersCollection).FindOne(ctx, filter)

	var user domain.UserModel
	err := result.Decode(&user)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return &user, nil
}

func (m *mongoRepo) SelectAllUsers(ctx context.Context) ([]*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{}

	cursor, err := m.db.Collection(db.UsersCollection).Find(ctx, filter)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.Find", "user not found in database")
	}

	users := []*domain.UserModel{}
	err = cursor.All(ctx, &users)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "cursor.All")
	}

	return users, nil
}

func (m *mongoRepo) SelectUserByEmail(ctx context.Context, email string) (*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "email", Value: email}}

	result := m.db.Collection(db.UsersCollection).FindOne(ctx, filter)

	var user domain.UserModel
	err := result.Decode(&user)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return &user, nil
}

func (m *mongoRepo) UpdateUser(ctx context.Context, user *domain.UserModel) (*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: user.ID}}
	result, err := m.db.Collection(db.UsersCollection).ReplaceOne(ctx, filter, user)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.ReplaceOne", "user failed to update")
	}

	if result.MatchedCount < 1 {
		return nil, errors.New(errors.Database, err, "result.MatchedCount", "user not found")
	}

	return user, nil
}

func (m *mongoRepo) UpdateUserAvatar(ctx context.Context, config *domain.AvatarConfig) (*domain.UserModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	id, err := bson.ObjectIDFromHex(config.OwnerID)
	if err != nil {
		return nil, errors.New(errors.Encoding, err, "bson.ObjectIDFromHex")
	}

	filter := bson.D{{Key: "_id", Value: id}}
	update := bson.D{{Key: "$set", Value: bson.D{{Key: "avatar_config", Value: config}}}}

	result := m.db.Collection(db.UsersCollection).FindOneAndUpdate(ctx, filter, update, options.FindOneAndUpdate().SetReturnDocument(options.After))
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.FindOneAndUpdate", "failed to update user")
	}

	var user domain.UserModel
	if err := result.Decode(&user); err != nil {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return &user, nil
}
