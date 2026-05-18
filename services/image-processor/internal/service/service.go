// Package service
package service

import (
	"context"
	"log"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/infra/proc"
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
	tmpImg, err := s.cloud.DownloadTmpMedia(ctx, opts.OwnerID, opts.Filename, cloud.IMAGE)
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "s.cloud.DownloadTmpImage")
	}
	defer func() {
		if err := tmpImg.CleanUp(ctx); err != nil {
			log.Printf("ERROR: tmpImg.CleanUp: %v", err)
			return
		}
	}()

	imgproc, err := proc.NewImgProc(tmpImg)
	if err != nil {
		return nil, errors.New(errors.Internal, err, "proc.NewImgProc")
	}

	imageModel, err := imgproc.ProcessImage(opts)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessImage")
	}

	for size := range imageModel.Images {
		varient, ok := imageModel.Details.Varients[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "imageModel.Images")
		}

		image, ok := imageModel.Images[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "imageModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, varient.Path, image); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}
	return imageModel, nil
}

func (s *service) ProcessAvatar(ctx context.Context, opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	log.Printf("imageOpts: %s", opts.OwnerID)
	tmpAvatar, err := s.cloud.DownloadTmpMedia(ctx, opts.OwnerID, opts.Filename, cloud.AVATAR)
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "s.cloud.DownloadTmpImage")
	}
	defer func() {
		if err := tmpAvatar.CleanUp(ctx); err != nil {
			log.Printf("ERROR: tmpAvatar.CleanUp: %v", err)
			return
		}
	}()

	imgProc, err := proc.NewImgProc(tmpAvatar)

	avatarModel, err := imgProc.ProcessAvatar(opts)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessAvatar")
	}

	for size, image := range avatarModel.Images {
		config, ok := avatarModel.Details.Varients[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "avatarModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, config.Path, image); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}
	return avatarModel, nil
}

func (s *service) ProcessDefaultAvatar(ctx context.Context, opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	log.Printf("AvatarOpts\n")
	log.Printf("  OwnerID: %s", opts.OwnerID)
	log.Printf("  IsPortrait: %t", opts.IsPortrait)
	log.Printf("  Filename: %s", "default_avatar.jpg")

	imgProc, err := proc.NewImgProcFromDefaultAvatar()
	if err != nil {
		return nil, errors.New(errors.Internal, err, "proc.NewImgProcFromDefaultAvatar")
	}
	imageModel, err := imgProc.ProcessDefaultAvatar(opts)
	if err != nil {
		return nil, errors.New(errors.API, err, "domain.ProcessAvatar")
	}

	for size, image := range imageModel.Images {
		config, ok := imageModel.Details.Varients[size]
		if !ok {
			return nil, errors.New(errors.NotFound, nil, "imageModel.Images")
		}
		if err := s.cloud.UploadImage(ctx, config.Path, image); err != nil {
			return nil, errors.New(errors.Cloud, err, "s.cloud.UploadImage")
		}
	}

	return imageModel, nil
}
