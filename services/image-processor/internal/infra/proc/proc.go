// Package proc
package proc

import (
	"image"
	"log"
	"os"
	"strings"
	"time"

	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/util"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ImageItem struct {
	Size  string
	Res   [2]int32
	Image image.Image
}

func NewImageItem(size string, res [2]int32, img image.Image) *ImageItem {
	return &ImageItem{
		Size:  size,
		Res:   res,
		Image: img,
	}
}

func (i *ImageItem) ResizeMedia() *image.NRGBA {
	resizedImage := imaging.Fill(i.Image, int(i.Res[0]), int(i.Res[1]), imaging.Top, imaging.Lanczos)
	if resizedImage != nil {
		return resizedImage
	}
	return nil
}

type ImgProc struct {
	Path     string
	Filename string
	Images   map[string]*ImageItem
}

func NewImgProc(tmp *cloud.TmpImage) (*ImgProc, error) {
	sizes := util.GetDefaultImageSizes()
	file, err := os.Open(tmp.Path)
	if err != nil {
		return nil, err
	}
	images := make(map[string]*ImageItem, len(sizes))
	for size, res := range sizes {
		src, err := imaging.Decode(file)
		if err != nil {
			return nil, err
		}

		if _, err := file.Seek(0, 0); err != nil {
			return nil, err
		}
		images[size] = &ImageItem{
			Size:  size,
			Res:   res,
			Image: src,
		}
	}

	if err := file.Close(); err != nil {
		log.Printf("ERROR: i.File.Close: %v", err)
	}

	return &ImgProc{
		Images: images,
	}, nil
}

func NewImgProcFromDefaultAvatar() (*ImgProc, error) {
	sizes := util.GetDefaultImageSizes()
	file, err := os.Open("./public/users/default/profile/avatar/default_avatar.jpg")
	if err != nil {
		return nil, err
	}
	defer func() {
		if err := file.Close(); err != nil {
			log.Printf("ERROR: file.Close: %v", err)
		}
	}()
	images := make(map[string]*ImageItem, len(sizes))
	for size, res := range sizes {
		src, err := imaging.Decode(file)
		if err != nil {
			return nil, err
		}

		if _, err := file.Seek(0, 0); err != nil {
			return nil, err
		}
		images[size] = &ImageItem{
			Size:  size,
			Res:   res,
			Image: src,
		}
	}

	if err := file.Close(); err != nil {
		log.Printf("ERROR: i.File.Close: %v", err)
	}

	return &ImgProc{
		Images: images,
	}, nil
}

func (i *ImgProc) ProcessDefaultAvatar(opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	defaultAvatar := types.GetDefaultAvatar()
	contentType := types.AvatarContent
	varients := make(map[string]*types.Varients, len(i.Images))
	images := make(map[string]*image.NRGBA, len(i.Images))

	for size, conf := range i.Images {
		pathSlice := contentType.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, defaultAvatar.String())

		varients[size] = &types.Varients{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  conf.Res,
		}
		images[size] = conf.ResizeMedia()
	}

	return &domain.ImageModel{
		OwnerID: opts.OwnerID,
		Details: &types.Details{
			IsPortrait: opts.IsPortrait,
			Filename:   opts.Filename,
			Varients:   varients,
		},
		Images:    images,
		CreatedAt: bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}, nil
}

func (i *ImgProc) ProcessImage(opts *domain.ImageOpts) (*domain.ImageModel, error) {
	images := make(map[string]*image.NRGBA, len(i.Images))
	varients := make(map[string]*types.Varients, len(i.Images))
	for size, item := range i.Images {
		pathSlice := opts.ContentType.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, opts.Filename)

		varients[size] = &types.Varients{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  item.Res,
		}
		images[size] = item.ResizeMedia()
	}

	id, err := bson.ObjectIDFromHex(opts.ID)
	if err != nil {
		return nil, err
	}

	return &domain.ImageModel{
		ID:      id,
		OwnerID: opts.OwnerID,
		Details: &types.Details{
			Filename:   opts.Filename,
			IsPortrait: opts.IsPortrait,
			Varients:   varients,
		},
		Images:    images,
		CreatedAt: bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}, nil
}

func (i *ImgProc) ProcessAvatar(opts *domain.AvatarOpts) (*domain.ImageModel, error) {
	images := make(map[string]*image.NRGBA, len(i.Images))
	varients := make(map[string]*types.Varients, len(i.Images))
	for size, conf := range i.Images {
		pathSlice := types.AvatarContent.GetPathSlice(opts.OwnerID)
		pathSlice = append(pathSlice, size, opts.Filename)

		varients[size] = &types.Varients{
			Alt:  opts.Alt,
			Path: strings.Join(pathSlice, "/"),
			Res:  conf.Res,
		}
		images[size] = conf.ResizeMedia()
	}

	id, err := bson.ObjectIDFromHex(opts.OwnerID)
	if err != nil {
		return nil, err
	}

	return &domain.ImageModel{
		ID:      id,
		OwnerID: opts.OwnerID,
		Details: &types.Details{
			Filename:   opts.Filename,
			IsPortrait: opts.IsPortrait,
			Varients:   varients,
		},
		Images:    images,
		CreatedAt: bson.NewDateTimeFromTime(time.Now()),
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}, nil
}
