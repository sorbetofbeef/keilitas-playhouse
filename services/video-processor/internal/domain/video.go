// Package domain
package domain

import (
	"context"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func GetDefaultVideoSizes() map[string][2]int32 {
	sizeMap := map[string][2]int32{
		"high": {1080, 1920},
		"low":  {360, 640},
	}

	return sizeMap
}

type VideoOpts struct {
	ID          string             `json:"id"`
	OwnerID     string             `json:"owner_id"`
	Alt         string             `json:"username"`
	Filename    string             `json:"filename"`
	ContentType *types.ContentType `json:"content_type"`
	IsPortrait  bool               `json:"is_portrait"`
}

type VideoModel struct {
	ID        bson.ObjectID    `json:"id,omitempty" bson:"_id,omitempty"`
	OwnerID   string           `json:"owner_id" bson:"owner_id"`
	Details   *types.Details   `json:"details" bson:"previews"`
	Previews  []*types.Details `json:"previews" bson:"previews"`
	CreatedAt bson.DateTime    `json:"created_at" bson:"created_at"`
	UpdatedAt bson.DateTime    `json:"updated_at" bson:"updated_at"`
}

func (v *VideoModel) ToMessaging() *messaging.VidProcessorResponseData {
	res := messaging.VidProcessorResponseData{
		ID:        v.ID.Hex(),
		OwnerID:   v.OwnerID,
		CreatedAt: v.CreatedAt.Time(),
		UpdatedAt: v.UpdatedAt.Time(),
		Details:   v.Details,
		Previews:  v.Previews,
	}

	return &res
}

type VideosResponse struct {
	Videos map[string]*VideoModel
}

type Processor interface {
	ProcessVideo(ctx context.Context, opts *VideoOpts) (*VideoModel, error)
}
