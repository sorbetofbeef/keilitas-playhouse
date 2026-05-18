package domain

import "github.com/sorbetofbeef/keilitas-playhouse/shared/types"

type Config struct {
	Alt  string   `json:"alt" bson:"alt"`
	Path string   `json:"path" bson:"path"`
	Res  [2]int32 `json:"res" bson:"res"`
}

type ImageConfig struct {
	ID      string         `json:"id" bson:"-"`
	OwnerID string         `json:"owner_id" bson:"-"`
	Details *types.Details `json:"details" bson:"details"`
}
