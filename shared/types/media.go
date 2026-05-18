package types

import (
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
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

func (i *ImageDetail) GetDetails() *Details {
	details := Details{
		Filename:   i.details.GetFilename(),
		IsPortrait: i.details.GetIsPortrait(),
		Varients:   make(map[string]*Varients, len(i.details.GetVarients())),
	}

	for size, varient := range i.details.GetVarients() {
		details.Varients[size] = &Varients{
			Path: varient.Path,
			Alt:  varient.Alt,
			Res:  [2]int32{varient.Res.X, varient.Res.Y},
		}
	}
	return &details
}

func (v *VideoDetail) GetDetails() *Details {
	details := Details{
		Filename:   v.details.GetFilename(),
		IsPortrait: v.details.GetIsPortrait(),
		Varients:   make(map[string]*Varients, len(v.details.GetVarients())),
	}

	for size, varient := range v.details.GetVarients() {
		details.Varients[size] = &Varients{
			Path: varient.Path,
			Alt:  varient.Alt,
			Res:  [2]int32{varient.Res.X, varient.Res.Y},
		}
	}
	return &details
}

type MediaDetails[T ImageDetail | VideoDetail] interface {
	GetDetails() *Details
}

func ParseDetails[T ImageDetail | VideoDetail](detail MediaDetails[T]) *Details {
	return detail.GetDetails()
}
