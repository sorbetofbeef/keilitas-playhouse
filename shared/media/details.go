package media

import (
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	pbv "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
)

type Varients struct {
	Path string   `json:"path" bson:"path"`
	Alt  string   `json:"alt" bson:"alt"`
	Res  [2]int32 `json:"res" bson:"res"`
}

type Details struct {
	Filename   string               `json:"filename" bson:"filename"`
	IsPortrait bool                 `json:"is_portrait" bson:"is_portrait"`
	Varients   map[string]*Varients `json:"varients" bson:"varients,omitempty"`
}

type ImageDetail struct {
	details *pbi.Details
}

type VideoDetail struct {
	details *pbv.Details
}

type AvatarDetail struct {
	details *pbu.AvatarConfig
}

func NewImageDetail(detail *pbi.Details) *ImageDetail {
	return &ImageDetail{
		details: detail,
	}
}

func NewVideoDetail(detail *pbv.Details) *VideoDetail {
	return &VideoDetail{
		details: detail,
	}
}

func NewAvatarDetail(detail *pbu.AvatarConfig) *AvatarDetail {
	return &AvatarDetail{
		details: detail,
	}
}
