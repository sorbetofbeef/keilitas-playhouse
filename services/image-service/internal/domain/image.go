// Package domain
package domain

import (
	"context"

	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/protobuf/types/known/timestamppb"
)

type CreateImageRequest struct {
	OwnerID     string         `json:"owner_id" bson:"owner_id,omitempty"`
	Title       string         `json:"title" bson:"title,omitempty"`
	Description string         `json:"description" bson:"description,omitempty"`
	Details     *types.Details `json:"details" bson:"details"`
}

type CreateImageResponse struct {
	ID        bson.ObjectID `json:"id" bson:"_id"`
	OwnerID   string        `json:"owner_id"`
	Filename  string        `json:"filename" bson:"filename"`
	CreatedAt bson.DateTime `json:"created_at" bson:"created_at"`
	UploadURL string        `json:"upload_url" bson:"-"`
}

type ImageModel struct {
	ID          bson.ObjectID  `json:"id" bson:"_id,omitempty"`
	OwnerID     string         `json:"owner_id,omitempty" bson:"owner_id"`
	Title       string         `json:"title,omitempty" bson:"title"`
	Description string         `json:"description,omitempty" bson:"description"`
	Details     *types.Details `json:"details,omitempty" bson:"details"`
	CreatedAt   bson.DateTime  `json:"created_at,omitempty" bson:"created_at"`
	UpdatedAt   bson.DateTime  `json:"updated_at,omitempty" bson:"updated_at"`
}

func (m *ImageModel) ToProto() *pbi.Image {
	pbImage := &pbi.Image{
		Id:          m.ID.Hex(),
		Title:       m.Title,
		OwnerId:     m.OwnerID,
		Description: m.Description,
		Details: &pbi.Details{
			Filename:   m.Details.Filename,
			IsPortrait: m.Details.IsPortrait,
			Varients:   make(map[string]*pbi.Varient, len(m.Details.Varients)),
		},
		CreatedAt: timestamppb.New(m.CreatedAt.Time()),
		UpdatedAt: timestamppb.New(m.UpdatedAt.Time()),
	}
	for size, config := range m.Details.Varients {
		pbImage.Details.Varients[size] = &pbi.Varient{
			Alt:  config.Alt,
			Path: config.Path,
			Res:  &pbi.Res{X: config.Res[0], Y: config.Res[1]},
		}
	}

	return pbImage
}

func (l *CreateImageResponse) ToProto() *pbi.CreateImageResponse {
	return &pbi.CreateImageResponse{
		Id:        l.ID.Hex(),
		OwnerId:   l.OwnerID,
		Filename:  l.Filename,
		UploadUrl: l.UploadURL,
		CreatedAt: timestamppb.New(l.CreatedAt.Time()),
	}
}

type DeleteResponse struct {
	ID      string `json:"id"`
	OwnerID string `json:"owner_id"`
	Title   string `json:"filename"`
}

func (req *DeleteResponse) ToProto() *pbi.DeleteImageResponse {
	return &pbi.DeleteImageResponse{
		Id:       req.ID,
		OwnerId:  req.OwnerID,
		Filename: req.Title,
	}
}

type ImageRepo interface {
	InsertImage(ctx context.Context, image *ImageModel) (*ImageModel, error)
	SelectAllImages(ctx context.Context) ([]*ImageModel, error)
	SelectImagesByOwnerID(ctx context.Context, ownerID string) ([]*ImageModel, error)
	SelectImageByID(ctx context.Context, id bson.ObjectID) (*ImageModel, error)
	UpdateImage(ctx context.Context, image *ImageModel) (*ImageModel, error)
	DeleteImage(ctx context.Context, id bson.ObjectID) (*ImageModel, error)
}

type ImageService interface {
	CreateImage(ctx context.Context, req *CreateImageRequest) (*CreateImageResponse, error)
	FetchImageByID(ctx context.Context, id bson.ObjectID) (*ImageModel, error)
	FetchImagesByOwnerID(ctx context.Context, ownerID string) ([]*ImageModel, error)
	FetchAllImages(ctx context.Context) ([]*ImageModel, error)
	UpdateImage(ctx context.Context, image *ImageModel) (*ImageModel, error)
	DeleteImage(ctx context.Context, id bson.ObjectID) (*DeleteResponse, error)
	UpdateProcessedImage(ctx context.Context, config *ImageConfig) (*ImageModel, error)
}
