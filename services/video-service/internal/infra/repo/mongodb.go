// Package repo
package repo

import (
	"context"
	"log"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-service/internal/domain"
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

func (m *mongoRepo) InsertVideo(ctx context.Context, video *domain.VideoModel) (*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()
	video.CreatedAt = bson.NewDateTimeFromTime(time.Now())
	video.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	result, err := m.db.Collection(db.VideosCollection).InsertOne(ctx, video)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.InsertOne")
	}

	var ok bool
	video.ID, ok = result.InsertedID.(bson.ObjectID)
	if !ok {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return video, nil
}

func (m *mongoRepo) SelectVideoByID(ctx context.Context, id bson.ObjectID) (*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}

	result := m.db.Collection(db.VideosCollection).FindOne(ctx, filter)

	var video domain.VideoModel
	err := result.Decode(&video)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "result.Decode")
	}

	return &video, nil
}

func (m *mongoRepo) SelectAllVideos(ctx context.Context) ([]*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{}

	cursor, err := m.db.Collection(db.VideosCollection).Find(ctx, filter)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.Find")
	}

	var videos []*domain.VideoModel
	err = cursor.All(ctx, &videos)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "cursore.All")
	}

	return videos, nil
}

func (m *mongoRepo) SelectVideosByOwnerID(ctx context.Context, ownerID string) ([]*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "owner_id", Value: ownerID}}

	cursor, err := m.db.Collection(db.VideosCollection).Find(ctx, filter)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.Find")
	}

	videos := []*domain.VideoModel{}
	err = cursor.All(ctx, &videos)
	if err != nil {
		return nil, errors.New(errors.Decoding, err, "cursore.All")
	}
	log.Printf("Length of videos: %d", len(videos))

	return videos, nil
}

func (m *mongoRepo) UpdateVideo(ctx context.Context, video *domain.VideoModel) (*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	video.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	filter := bson.D{{Key: "_id", Value: video.ID}}

	result, err := m.db.Collection(db.VideosCollection).ReplaceOne(ctx, filter, video)
	if err != nil {
		return nil, errors.New(errors.Database, err, "collection.ReplaceOne")
	}
	if result.ModifiedCount < 1 {
		return nil, errors.New(errors.NotFound, err, "result.ModifiedCount")
	}

	return video, nil
}

func (m *mongoRepo) DeleteVideo(ctx context.Context, id bson.ObjectID) (*domain.VideoModel, error) {
	ctx, cancel := context.WithTimeout(ctx, m.timeout)
	defer cancel()

	filter := bson.D{{Key: "_id", Value: id}}
	video, err := m.SelectVideoByID(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "m.SelectVideoByID")
	}

	if _, err := m.db.Collection(db.VideosCollection).DeleteOne(ctx, filter); err != nil {
		return nil, errors.New(errors.Database, err, "collection.DeleteOne")
	}
	return video, nil
}
