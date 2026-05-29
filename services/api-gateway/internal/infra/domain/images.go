package domain

import (
	"net/http"
	"time"

	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
)

type ImageModel struct {
	ID          string    `json:"id"`
	OwnerID     string    `json:"owner_id,omitempty"`
	Title       string    `json:"title,omitempty"`
	Description string    `json:"description,omitempty"`
	Details     *Details  `json:"details,omitempty"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type UpdateImageRequest struct {
	ID          string `json:"id"`
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
}

type ImageOpts struct {
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
}

type DeleteImageRequest struct {
	ID string `json:"id"`
}

type OwnerIDImagesRequest struct {
	OwnerID string `json:"owner_id"`
}

type FetchImageRequest struct {
	ID string `json:"id"`
}

type DeleteImageResponse struct {
	Filename string `json:"filename"`
}

type NewImageResponse struct {
	ID        string    `json:"id"`
	OwnerID   string    `json:"owner_id"`
	Filename  string    `json:"filename"`
	UploadURL string    `json:"upload_url"`
	CreatedAt time.Time `json:"created_at"`
}

type NewImageRequest struct {
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Filename    string `json:"filename"`
	IsPortrait  bool   `json:"is_portrait"`
}

func (req *UpdateImageRequest) ToProto() *pbi.UpdateImageRequest {
	return &pbi.UpdateImageRequest{
		Id:          req.ID,
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
	}
}

// ToProto - OwnerIDImageRequest
func (req *OwnerIDImagesRequest) ToProto() *pbi.OwnerIDRequest {
	return &pbi.OwnerIDRequest{
		OwnerId: req.OwnerID,
	}
}

// ToProto - NewImageRequest
func (req *NewImageRequest) ToProto() *pbi.CreateImageRequest {
	return &pbi.CreateImageRequest{
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
		ImageOpts: &pbi.ImageOpts{
			Filename:   req.Filename,
			IsPortrait: req.IsPortrait,
		},
	}
}

// ToProto - DeleteImageRequest
func (req *DeleteImageRequest) ToProto() *pbi.DeleteImageRequest {
	return &pbi.DeleteImageRequest{
		Id: req.ID,
	}
}

func (v *Varient) ToImageProto() *pbi.Varient {
	return &pbi.Varient{
		Alt:  v.Alt,
		Path: v.Path,
		Res:  &pbi.Res{X: v.Res[0], Y: v.Res[1]},
	}
}

func (d *Details) ToImageProto() *pbi.Details {
	varients := make(map[string]*pbi.Varient, len(d.Varients))
	for size, config := range d.Varients {
		varients[size] = config.ToImageProto()
	}
	return &pbi.Details{
		Filename:   d.Filename,
		IsPortrait: d.IsPortrait,
		Varients:   varients,
	}
}

func (f *FetchImageRequest) ToProto() *pbi.IDRequest {
	return &pbi.IDRequest{
		Id: f.ID,
	}
}

type ImageAdapter interface {
	GetImagesURL() string
	UploadImage(w http.ResponseWriter, r *http.Request)
	UpdateImage(w http.ResponseWriter, r *http.Request)
	DeleteImage(w http.ResponseWriter, r *http.Request)
	FetchImageByID(w http.ResponseWriter, r *http.Request)
	FetchImages(w http.ResponseWriter, r *http.Request)
	FetchImagesByOwnerID(w http.ResponseWriter, r *http.Request)
}
