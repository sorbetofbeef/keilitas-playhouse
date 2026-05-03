// Package domain
package domain

import (
	"context"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"strings"
	"time"

	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	sharedTypes "github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func GetDefaultImageSizes() map[string][2]int32 {
	sizeMap := map[string][2]int32{
		"xl":        {1080, 1920},
		"lg":        {720, 1280},
		"md":        {480, 854},
		"sm":        {360, 640},
		"xs":        {240, 426},
		"thumbnail": {144, 256},
	}

	return sizeMap
}

type ImageOpts struct {
	ID          string                   `json:"id"`
	OwnerID     string                   `json:"owner_id"`
	Alt         string                   `json:"username"`
	Filename    string                   `json:"filename"`
	ContentType *sharedTypes.ContentType `json:"content_type"`
	IsPortrait  bool                     `json:"is_portrait"`
	Sizes       map[string][2]int32      `json:"sizes"`
}

type AvatarOpts struct {
	ID         string `json:"id"`
	OwnerID    string `json:"owner_id"`
	Alt        string `json:"alt"`
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
}

type Image struct {
	Alt   string       `json:"alt" bson:"alt"`
	Path  string       `json:"path" bson:"path"`
	Res   [2]int32     `json:"res" bson:"res"`
	InMem *image.NRGBA `json:"-" bson:"-"`
}

type ImageModel struct {
	ID         bson.ObjectID     `json:"id,omitempty" bson:"_id,omitempty"`
	OwnerID    string            `json:"owner_id" bson:"owner_id"`
	Filename   string            `json:"filename" bson:"filename"`
	IsPortrait bool              `json:"is_portrait" bson:"is_portrait"`
	Images     map[string]*Image `json:"images" bson:"images"`
	CreatedAt  bson.DateTime     `json:"created_at" bson:"created_at"`
	UpdatedAt  bson.DateTime     `json:"updated_at" bson:"updated_at"`
}

type ImagesResponse struct {
	Models map[string]*ImageModel
}

type Processor interface {
	ProcessImage(ctx context.Context, opts *ImageOpts) (*ImageModel, error)
	ProcessAvatar(ctx context.Context, opts *AvatarOpts) (*ImageModel, error)
	ProcessDefaultAvatar(ctx context.Context, opts *AvatarOpts) (*ImageModel, error)
}

var AvatarSizes = GetDefaultImageSizes()

func ProcessDefaultAvatar(opts *AvatarOpts, file io.ReadSeekCloser) (*ImageModel, error) {
	defaultAvatar := sharedTypes.GetDefaultAvatar()
	contentType := sharedTypes.AvatarContent
	images := make(map[string]*Image, len(AvatarSizes))

	for size, res := range AvatarSizes {
		pathSlice := contentType.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, defaultAvatar.String())

		src, err := imaging.Decode(file)
		if err != nil {
			return nil, err
		}

		if _, err := file.Seek(0, 0); err != nil {
			return nil, err
		}

		images[size] = &Image{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  res,
		}
		resizedImg := images[size].ResizeMedia(src)
		images[size].InMem = resizedImg
	}

	return &ImageModel{
		OwnerID:    opts.OwnerID,
		IsPortrait: opts.IsPortrait,
		Filename:   defaultAvatar.String(),
		Images:     images,
		CreatedAt:  bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt:  bson.NewDateTimeFromTime(time.Now()),
	}, nil
}

func ProcessImage(opts *ImageOpts, tmpImage *cloud.TmpImage) (*ImageModel, error) {
	images := make(map[string]*Image, len(opts.Sizes))
	for size, quality := range opts.Sizes {
		pathSlice := opts.ContentType.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, opts.Filename)

		src, err := imaging.Open(tmpImage.Path)
		if err != nil {
			return nil, err
		}
		images[size] = &Image{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  quality,
		}
		resizedImg := images[size].ResizeMedia(src)
		images[size].InMem = resizedImg
	}

	id, err := bson.ObjectIDFromHex(opts.ID)
	if err != nil {
		return nil, err
	}

	return &ImageModel{
		ID:         id,
		OwnerID:    opts.OwnerID,
		IsPortrait: opts.IsPortrait,
		Filename:   opts.Filename,
		Images:     images,
		CreatedAt:  bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt:  bson.NewDateTimeFromTime(time.Now()),
	}, nil
}

func ProcessAvatar(opts *AvatarOpts, tmpAvatar *cloud.TmpImage) (*ImageModel, error) {
	avatars := make(map[string]*Image, len(AvatarSizes))
	for size, quality := range AvatarSizes {
		pathSlice := sharedTypes.AvatarContent.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, opts.Filename)

		src, err := imaging.Open(tmpAvatar.Path)
		if err != nil {
			return nil, err
		}
		avatars[size] = &Image{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  quality,
		}
		resizedImg := avatars[size].ResizeMedia(src)
		avatars[size].InMem = resizedImg
	}

	id, err := bson.ObjectIDFromHex(opts.OwnerID)
	if err != nil {
		return nil, err
	}

	return &ImageModel{
		ID:         id,
		OwnerID:    opts.OwnerID,
		IsPortrait: opts.IsPortrait,
		Filename:   opts.Filename,
		Images:     avatars,
		CreatedAt:  bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt:  bson.NewDateTimeFromTime(time.Now()),
	}, nil
}

func (c *Image) ResizeMedia(img image.Image) *image.NRGBA {
	resizedImage := imaging.Fill(img, int(c.Res[0]), int(c.Res[1]), imaging.Top, imaging.Lanczos)
	if resizedImage != nil {
		return resizedImage
	}
	return nil
}
