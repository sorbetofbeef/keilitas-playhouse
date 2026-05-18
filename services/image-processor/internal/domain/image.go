// Package domain
package domain

import (
	"context"
	"image"
	_ "image/jpeg"
	_ "image/png"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	sharedTypes "github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ImageOpts struct {
	ID          string                   `json:"id"`
	OwnerID     string                   `json:"owner_id"`
	Filename    string                   `json:"filename"`
	Alt         string                   `json:"username"`
	ContentType *sharedTypes.ContentType `json:"content_type"`
	IsPortrait  bool                     `json:"is_portrait"`
}

type AvatarOpts struct {
	ID         string `json:"id"`
	OwnerID    string `json:"owner_id"`
	Alt        string `json:"alt"`
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
}

type ImageModel struct {
	ID        bson.ObjectID           `json:"id,omitempty" bson:"_id,omitempty"`
	OwnerID   string                  `json:"owner_id" bson:"owner_id"`
	Details   *types.Details          `json:"details" bson:"details"`
	Images    map[string]*image.NRGBA `json:"-" bson:"-"`
	CreatedAt bson.DateTime           `json:"created_at" bson:"created_at"`
	UpdatedAt bson.DateTime           `json:"updated_at" bson:"updated_at"`
}

type ImagesResponse struct {
	Models map[string]*ImageModel
}

type Processor interface {
	ProcessImage(ctx context.Context, opts *ImageOpts) (*ImageModel, error)
	ProcessAvatar(ctx context.Context, opts *AvatarOpts) (*ImageModel, error)
	ProcessDefaultAvatar(ctx context.Context, opts *AvatarOpts) (*ImageModel, error)
}
