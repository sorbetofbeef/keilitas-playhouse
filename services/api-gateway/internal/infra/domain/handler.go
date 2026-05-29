// Package domain
package domain

import (
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	pbv "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
)

type Varient struct {
	Alt  string   `json:"alt"`
	Path string   `json:"path"`
	Res  [2]int32 `json:"res"`
}

type Details struct {
	ID         string              `json:"id,omitempty"`
	OwnerID    string              `json:"owner_id,omitempty"`
	IsPortrait bool                `json:"is_portrait,omitempty"`
	Filename   string              `json:"filename,omitempty"`
	Varients   map[string]*Varient `json:"varients,omitempty"`
}

type Media[T ProtoImage | ProtoVideo] interface {
	GetDetails() *Details
}

type ProtoImage struct {
	Detail *pbi.Details
}

type ProtoVideo struct {
	Detail *pbv.Details
}

func NewProtoImage(detail *pbi.Details) *ProtoImage {
	return &ProtoImage{
		Detail: detail,
	}
}

func NewProtoVideo(detail *pbv.Details) *ProtoVideo {
	return &ProtoVideo{
		Detail: detail,
	}
}

func (p *ProtoImage) GetDetails() *Details {
	pDetails := p.Detail
	details := &Details{
		IsPortrait: pDetails.GetIsPortrait(),
		Filename:   pDetails.GetFilename(),
	}
	pVarients := pDetails.GetVarients()
	if pVarients != nil {
		varients := make(map[string]*Varient, len(pVarients))
		for size, v := range pVarients {
			res := v.GetRes()
			varients[size] = &Varient{
				Alt:  v.GetAlt(),
				Path: v.GetPath(),
				Res:  [2]int32{res.GetX(), res.GetY()},
			}
		}
		details.Varients = varients
	}
	return details
}

func (p *ProtoVideo) GetDetails() *Details {
	pDetails := p.Detail
	details := &Details{
		IsPortrait: pDetails.GetIsPortrait(),
		Filename:   pDetails.GetFilename(),
	}
	pVarients := pDetails.GetVarients()
	if pVarients != nil {
		varients := make(map[string]*Varient, len(pVarients))
		for size, v := range pVarients {
			res := v.GetRes()
			varients[size] = &Varient{
				Alt:  v.GetAlt(),
				Path: v.GetPath(),
				Res:  [2]int32{res.GetX(), res.GetY()},
			}
		}
		details.Varients = varients
	}
	return details
}

func ParseDetails[T ProtoImage | ProtoVideo](media Media[T]) *Details {
	return media.GetDetails()
}

type HTTPAdapter interface {
	AuthAdapter
	ImageAdapter
	UserAdapter
	VideoAdapter
}
