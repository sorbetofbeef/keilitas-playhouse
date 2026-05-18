// Package domain
package domain

import (
	"context"

	pbv "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/protobuf/types/known/timestamppb"
)

type CreateVideoRequest struct {
	OwnerID     string         `json:"owner_id" bson:"owner_id,omitempty"`
	Title       string         `json:"title" bson:"title,omitempty"`
	Description string         `json:"description" bson:"description,omitempty"`
	Details     *types.Details `json:"video_config" bson:"video_config"`
}

type CreateVideoResponse struct {
	ID        bson.ObjectID `json:"id" bson:"_id"`
	OwnerID   string        `json:"owner_id"`
	Filename  string        `json:"filename" bson:"filename"`
	CreatedAt bson.DateTime `json:"created_at" bson:"created_at"`
	UploadURL string        `json:"upload_url" bson:"-"`
}

type DeleteVideoResponse struct {
	ID      string `json:"id"`
	OwnerID string `json:"owner_id"`
	Title   string `json:"filename"`
}

type VideoModel struct {
	ID           bson.ObjectID    `json:"id" bson:"_id,omitempty"`
	OwnerID      string           `json:"owner_id,omitempty" bson:"owner_id"`
	Title        string           `json:"title,omitempty" bson:"title"`
	Description  string           `json:"description,omitempty" bson:"description"`
	Previews     []*types.Details `json:"previews,omitempty" bson:"previews"`
	VideoDetails *types.Details   `json:"video_details,omitempty" bson:"video_details"`
	CreatedAt    bson.DateTime    `json:"created_at,omitempty" bson:"created_at"`
	UpdatedAt    bson.DateTime    `json:"updated_at,omitempty" bson:"updated_at"`
}

func (m *VideoModel) ToProto() *pbv.Video {
	pbVideo := &pbv.Video{
		Id:          m.ID.Hex(),
		Title:       m.Title,
		OwnerId:     m.OwnerID,
		Description: m.Description,
		Previews:    []*pbv.Details{},
		VideoDetails: &pbv.Details{
			Filename:   m.VideoDetails.Filename,
			IsPortrait: m.VideoDetails.IsPortrait,
			Varients:   make(map[string]*pbv.Varient, len(m.VideoDetails.Varients)),
		},
		CreatedAt: timestamppb.New(m.CreatedAt.Time()),
		UpdatedAt: timestamppb.New(m.UpdatedAt.Time()),
	}
	for size, config := range m.VideoDetails.Varients {
		pbVideo.VideoDetails.Varients[size] = &pbv.Varient{
			Alt:  config.Alt,
			Path: config.Path,
			Res:  &pbv.Res{X: config.Res[0], Y: config.Res[1]},
		}
	}

	for _, d := range m.Previews {
		details := pbv.Details{
			Filename:   d.Filename,
			IsPortrait: d.IsPortrait,
			Varients:   make(map[string]*pbv.Varient, len(d.Varients)),
		}

		for k, v := range d.Varients {
			details.Varients[k] = &pbv.Varient{
				Path: v.Path,
				Alt:  v.Alt,
				Res: &pbv.Res{
					X: v.Res[0],
					Y: v.Res[1],
				},
			}
		}

		pbVideo.Previews = append(pbVideo.Previews, &details)
	}

	return pbVideo
}

func (l *CreateVideoResponse) ToProto() *pbv.CreateVideoResponse {
	return &pbv.CreateVideoResponse{
		Id:        l.ID.Hex(),
		OwnerId:   l.OwnerID,
		Filename:  l.Filename,
		UploadUrl: l.UploadURL,
		CreatedAt: timestamppb.New(l.CreatedAt.Time()),
	}
}

func (req *DeleteVideoResponse) ToProto() *pbv.DeleteVideoResponse {
	return &pbv.DeleteVideoResponse{
		Id:       req.ID,
		OwnerId:  req.OwnerID,
		Filename: req.Title,
	}
}

type VideoRepo interface {
	InsertVideo(ctx context.Context, video *VideoModel) (*VideoModel, error)
	SelectAllVideos(ctx context.Context) ([]*VideoModel, error)
	SelectVideosByOwnerID(ctx context.Context, ownerID string) ([]*VideoModel, error)
	SelectVideoByID(ctx context.Context, id bson.ObjectID) (*VideoModel, error)
	UpdateVideo(ctx context.Context, video *VideoModel) (*VideoModel, error)
	DeleteVideo(ctx context.Context, id bson.ObjectID) (*VideoModel, error)
}

type VideoService interface {
	CreateVideo(ctx context.Context, req *CreateVideoRequest) (*CreateVideoResponse, error)
	FetchVideoByID(ctx context.Context, id bson.ObjectID) (*VideoModel, error)
	FetchVideosByOwnerID(ctx context.Context, ownerID string) ([]*VideoModel, error)
	FetchAllVideos(ctx context.Context) ([]*VideoModel, error)
	UpdateVideo(ctx context.Context, video *VideoModel) (*VideoModel, error)
	DeleteVideo(ctx context.Context, id bson.ObjectID) (*DeleteVideoResponse, error)
	UpdateProcessedVideo(ctx context.Context, config *UpdateProcessedVideo) (*VideoModel, error)
}
