// Package service
package service

import (
	"context"
	"log"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/vod"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type service struct {
	cloud *cloud.Cloud
	repo  domain.VideoRepo
}

func NewService(cloud *cloud.Cloud, repo domain.VideoRepo) *service {
	return &service{
		cloud: cloud,
		repo:  repo,
	}
}

func (s *service) CreateVideo(ctx context.Context, req *domain.CreateVideoRequest) (*domain.CreateVideoResponse, error) {
	video := &domain.VideoModel{
		OwnerID:      req.OwnerID,
		Title:        req.Title,
		Description:  req.Description,
		VideoDetails: req.Details,
		CreatedAt:    bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt:    bson.NewDateTimeFromTime(time.Now()),
	}

	video, err := s.repo.InsertVideo(ctx, video)
	if err != nil {
		return nil, errors.New(errors.Database, err, "failed to create video")
	}
	filename := video.VideoDetails.Filename
	format, err := vod.FormatFromFilename(video.VideoDetails.Filename)
	if err != nil {
		return nil, err
	}
	url := s.cloud.SignMediaUploadURL(ctx, video.OwnerID, filename, format.String(), cloud.VIDEO)
	if url == "" {
		return nil, errors.New(errors.API, nil, "s.cloud.SignVideoUploadURL")
	}

	videoRes := domain.CreateVideoResponse{
		ID:        video.ID,
		OwnerID:   video.OwnerID,
		Filename:  filename,
		CreatedAt: video.CreatedAt,
		UploadURL: url,
	}
	log.Printf("User ID: %s", videoRes.OwnerID)

	return &videoRes, nil
}

func (s *service) FetchAllVideos(ctx context.Context) ([]*domain.VideoModel, error) {
	videos, err := s.repo.SelectAllVideos(ctx)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectAllVideos")
	}
	return videos, nil
}

func (s *service) FetchVideoByID(ctx context.Context, id bson.ObjectID) (*domain.VideoModel, error) {
	video, err := s.repo.SelectVideoByID(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectVideoID")
	}
	return video, nil
}

func (s *service) FetchVideosByOwnerID(ctx context.Context, ownerID string) ([]*domain.VideoModel, error) {
	videos, err := s.repo.SelectVideosByOwnerID(ctx, ownerID)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectVideosByOwnerID")
	}

	return videos, nil
}

func (s *service) UpdateVideo(ctx context.Context, video *domain.VideoModel) (*domain.VideoModel, error) {
	video, err := s.repo.UpdateVideo(ctx, video)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.UpdateVideo", "failed to update video")
	}

	return video, nil
}

func (s *service) DeleteVideo(ctx context.Context, id bson.ObjectID) (*domain.DeleteVideoResponse, error) {
	video, err := s.repo.DeleteVideo(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.DeleteVideo", "failed to delete video")
	}
	for _, detail := range video.VideoDetails.Varients {
		so := s.cloud.Bucket.Object(detail.Path)
		if err := so.Delete(ctx); err != nil {
			return nil, errors.New(errors.API, err, "so.Delete", "failed to delete cloud video")
		}
	}

	return &domain.DeleteVideoResponse{
		ID:      video.ID.Hex(),
		OwnerID: video.OwnerID,
		Title:   video.Title,
	}, nil
}

func (s *service) UpdateProcessedVideo(ctx context.Context, config *domain.UpdateProcessedVideo) (*domain.VideoModel, error) {
	id, err := bson.ObjectIDFromHex(config.ID)
	if err != nil {
		return nil, err
	}
	video, err := s.repo.SelectVideoByID(ctx, id)
	if err != nil {
		return nil, err
	}

	video.VideoDetails = config.Details
	video.Previews = config.Previews
	video, err = s.repo.UpdateVideo(ctx, video)
	if err != nil {
		return nil, err
	}

	return video, nil
}
