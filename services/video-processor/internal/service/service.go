// Package service
package service

import (
	"context"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/fsys"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/hls"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/probe"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type service struct {
	cloud *cloud.Cloud
}

func NewService(cloud *cloud.Cloud) *service {
	return &service{
		cloud: cloud,
	}
}

func (s *service) ProcessVideo(ctx context.Context, opts *domain.VideoOpts) (*domain.VideoModel, error) {
	prober := probe.NewFFProbe()
	fsys := fsys.NewFileSys(opts.OwnerID, prober)
	defer fsys.Close()

	so := s.cloud.DownloadTmpVideoObject(opts.OwnerID, opts.Filename)
	tmpVideo, err := fsys.CopyRawVideo(ctx, so, opts)
	if err != nil {
		return nil, errors.New(errors.System, err, "fsys.CopyRawVideo")
	}
	defer tmpVideo.CleanUp(ctx)

	trans := hls.NewFFMpeg(tmpVideo.IsPortrait)

	previews, err := trans.GeneratePreviews(tmpVideo)
	if err != nil {
		return nil, errors.New(errors.Transcoding, err, "s.trans.GeneratePreviews")
	}

	varients, err := trans.GenerateHLS(tmpVideo)
	if err != nil {
		return nil, errors.New(errors.System, err, "s.trans.GenerateHLS")
	}
	id, err := bson.ObjectIDFromHex(opts.ID)
	if err != nil {
		return nil, errors.New(errors.Encoding, err, "bson.ObjectIDFromHex")
	}

	if err := s.cloud.UploadVideo(ctx, tmpVideo.Path); err != nil {
		return nil, errors.New(errors.Cloud, err, "s.cloud.UploadVideo")
	}

	return &domain.VideoModel{
		ID:      id,
		OwnerID: opts.OwnerID,
		Details: &types.Details{
			Filename:   opts.Filename,
			IsPortrait: opts.IsPortrait,
			Varients:   varients,
		},
		Previews:  previews,
		CreatedAt: bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}, nil
}
