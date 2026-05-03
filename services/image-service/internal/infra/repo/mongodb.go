// Package repo
package repo

import (
	"context"
	"log"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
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

func (m *mongoRepo) InsertImage(ctx context.Context, image *domain.ImageModel) (*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()
	image.CreatedAt = bson.NewDateTimeFromTime(time.Now())
	image.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	result, err := m.db.Collection(db.ImagesCollection).InsertOne(ctx, image)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.InsertOne")
	}

	var ok bool
	image.ID, ok = result.InsertedID.(bson.ObjectID)
	if !ok {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return image, nil
}

func (m *mongoRepo) SelectImageByID(ctx context.Context, id bson.ObjectID) (*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}

	result := m.db.Collection(db.ImagesCollection).FindOne(ctx, filter)

	var image domain.ImageModel
	err := result.Decode(&image)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return &image, nil
}

func (m *mongoRepo) SelectAllImages(ctx context.Context) ([]*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{}

	cursor, err := m.db.Collection(db.ImagesCollection).Find(ctx, filter)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.Find")
	}

	var images []*domain.ImageModel
	err = cursor.All(ctx, &images)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "cursore.All")
	}

	return images, nil
}

func (m *mongoRepo) SelectImagesByOwnerID(ctx context.Context, ownerID string) ([]*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "owner_id", Value: ownerID}}

	cursor, err := m.db.Collection(db.ImagesCollection).Find(ctx, filter)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.Find")
	}

	images := []*domain.ImageModel{}
	err = cursor.All(ctx, &images)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "cursore.All")
	}
	log.Printf("Length of images: %d", len(images))

	return images, nil
}

func (m *mongoRepo) UpdateImage(ctx context.Context, image *domain.ImageModel) (*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	image.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	filter := bson.D{{Key: "_id", Value: image.ID}}

	result, err := m.db.Collection(db.ImagesCollection).ReplaceOne(ctx, filter, image)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.ReplaceOne")
	}
	if result.ModifiedCount < 1 {
		return nil, errors.New(errors.NotFound, err, "result.ModifiedCount")
	}

	return image, nil
}

func (m *mongoRepo) DeleteImage(ctx context.Context, id bson.ObjectID) (*domain.ImageModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}
	image, err := m.SelectImageByID(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "m.SelectImageByID")
	}

	if _, err := m.db.Collection(db.ImagesCollection).DeleteOne(ctx, filter); err != nil {
		return nil, errors.New(errors.Database, err, "collection.DeleteOne")
	}
	return image, nil
}
