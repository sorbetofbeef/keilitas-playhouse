// Package service
package service

import (
	"context"
	"log"
	"time"

	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type service struct {
	cloud *cloud.Cloud
	repo  domain.ImageRepo
}

func NewService(cloud *cloud.Cloud, repo domain.ImageRepo) *service {
	return &service{
		cloud: cloud,
		repo:  repo,
	}
}

func (s *service) CreateImage(ctx context.Context, req *domain.CreateImageRequest) (*domain.CreateImageResponse, error) {
	image := &domain.ImageModel{
		OwnerID:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
		ImageConfig: &domain.ImageConfig{
			IsPortrait: req.ImageConfig.IsPortrait,
			Filename:   req.ImageConfig.Filename,
		},
		CreatedAt: bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}

	image, err := s.repo.InsertImage(ctx, image)
	if err != nil {
		return nil, errors.New(errors.Database, err, "failed to create image")
	}
	filename := image.ImageConfig.Filename
	format, err := imaging.FormatFromFilename(image.ImageConfig.Filename)
	if err != nil {
		return nil, err
	}
	url := s.cloud.SignImageUploadURL(ctx, image.OwnerID, filename, "images", format.String())
	if url == "" {
		return nil, errors.New(errors.API, nil, "s.cloud.SignImageUploadURL")
	}

	imageRes := domain.CreateImageResponse{
		ID:        image.ID,
		OwnerID:   image.OwnerID,
		Filename:  filename,
		CreatedAt: image.CreatedAt,
		UploadURL: url,
	}
	log.Printf("User ID: %s", imageRes.OwnerID)

	return &imageRes, nil
}

func (s *service) FetchAllImages(ctx context.Context) ([]*domain.ImageModel, error) {
	images, err := s.repo.SelectAllImages(ctx)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectAllImages")
	}
	return images, nil
}

func (s *service) FetchImageByID(ctx context.Context, id bson.ObjectID) (*domain.ImageModel, error) {
	image, err := s.repo.SelectImageByID(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectImageID")
	}
	return image, nil
}

func (s *service) FetchImagesByOwnerID(ctx context.Context, ownerID string) ([]*domain.ImageModel, error) {
	images, err := s.repo.SelectImagesByOwnerID(ctx, ownerID)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectImagesByOwnerID")
	}

	return images, nil
}

func (s *service) UpdateImage(ctx context.Context, image *domain.ImageModel) (*domain.ImageModel, error) {
	image, err := s.repo.UpdateImage(ctx, image)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.UpdateImage", "failed to update image")
	}

	return image, nil
}

func (s *service) DeleteImage(ctx context.Context, id bson.ObjectID) (*domain.DeleteResponse, error) {
	image, err := s.repo.DeleteImage(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.DeleteImage", "failed to delete image")
	}
	for _, detail := range image.ImageConfig.Config {
		so := s.cloud.Bucket.Object(detail.Path)
		if err := so.Delete(ctx); err != nil {
			return nil, errors.New(errors.API, err, "so.Delete", "failed to delete cloud image")
		}
	}

	return &domain.DeleteResponse{
		ID:      image.ID.Hex(),
		OwnerID: image.OwnerID,
		Title:   image.Title,
	}, nil
}

func (s *service) UpdateProcessedImage(ctx context.Context, config *domain.ImageConfig) (*domain.ImageModel, error) {
	id, err := bson.ObjectIDFromHex(config.ID)
	if err != nil {
		return nil, err
	}
	image, err := s.repo.SelectImageByID(ctx, id)
	if err != nil {
		return nil, err
	}

	image.ImageConfig = config
	image, err = s.repo.UpdateImage(ctx, image)
	if err != nil {
		return nil, err
	}

	return image, nil
}
