// Package service
package service

import (
	"context"
	"log"
	"os"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type service struct {
	cloud *cloud.Cloud
}

func NewService(cloud *cloud.Cloud) *service {
	return &service{
		cloud: cloud,
	}
}

func (s *service) ProcessImage(ctx context.Context, opts *domain.ImageOpts) (*domain.ImageModel, error) {
	log.Printf("Processing image content: %s", opts.ID)
	log.Printf("Owned by: %s", opts.OwnerID)
	tmpImg, err := s.cloud.DownloadTmpImage(ctx, opts.OwnerID, "images", opts.Filename)
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "s.cloud.DownloadTmpImage")
	}
	defer func() {
		if err := tmpImg.CleanUp(ctx); err != nil {
			log.Printf("ERROR: tmpImg.CleanUp: %v", err)
			return
		}
	}()

	imageModel, err := domain.ProcessImage(opts, tmpImg)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessImage")
	}

	for size := range imageModel.Images {
		config, ok := imageModel.Images[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "imageModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, config.Path, config.InMem); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}
	return imageModel, nil
}

func (s *service) ProcessAvatar(ctx context.Context, opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	log.Printf("imageOpts: %s", opts.OwnerID)
	tmpAvatar, err := s.cloud.DownloadTmpImage(ctx, opts.OwnerID, "avatars", opts.Filename)
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "s.cloud.DownloadTmpImage")
	}
	defer func() {
		if err := tmpAvatar.CleanUp(ctx); err != nil {
			log.Printf("ERROR: tmpAvatar.CleanUp: %v", err)
			return
		}
	}()

	avatarModel, err := domain.ProcessAvatar(opts, tmpAvatar)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessAvatar")
	}

	for size := range avatarModel.Images {
		config, ok := avatarModel.Images[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "avatarModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, config.Path, config.InMem); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}
	return avatarModel, nil
}

func (s *service) ProcessDefaultAvatar(ctx context.Context, opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	file, err := os.Open("./public/users/default/profile/avatar/default_avatar.jpg")
	if err != nil {
		return nil, errors.New(errors.Internal, err, "os.Open")
	}
	defer func() {
		if err := file.Close(); err != nil {
			log.Printf("ERROR: file.Close: %v", err)
		}
	}()

	log.Printf("AvatarOpts\n")
	log.Printf("  OwnerID: %s", opts.OwnerID)
	log.Printf("  IsPortrait: %t", opts.IsPortrait)
	log.Printf("  Filename: %s", "default_avatar.jpg")

	imageModel, err := domain.ProcessDefaultAvatar(opts, file)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessAvatar")
	}

	for size := range imageModel.Images {
		config, ok := imageModel.Images[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "imageModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, config.Path, config.InMem); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}

	return imageModel, nil
}
