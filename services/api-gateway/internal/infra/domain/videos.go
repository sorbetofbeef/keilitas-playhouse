package domain

import (
	"net/http"
	"time"

	pbv "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
)

type VideoModel struct {
	ID          string     `json:"id"`
	OwnerID     string     `json:"owner_id,omitempty"`
	Title       string     `json:"title,omitempty"`
	Description string     `json:"description,omitempty"`
	Previews    []*Details `json:"previews,omitempty"`
	Details     *Details   `json:"details,omitempty"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
}

type UpdateVideoRequest struct {
	ID          string `json:"id"`
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
}

type VideoOpts struct {
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
}

type DeleteVideoRequest struct {
	ID string `json:"id"`
}

type OwnerIDVideosRequest struct {
	OwnerID string `json:"owner_id"`
}

type FetchVideoRequest struct {
	ID string `json:"id"`
}

type DeleteVideoResponse struct {
	Filename string `json:"filename"`
}

type NewVideoResponse struct {
	ID        string    `json:"id"`
	OwnerID   string    `json:"owner_id"`
	Filename  string    `json:"filename"`
	UploadURL string    `json:"upload_url"`
	CreatedAt time.Time `json:"created_at"`
}

type NewVideoRequest struct {
	OwnerID     string `json:"owner_id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Filename    string `json:"filename"`
	IsPortrait  bool   `json:"is_portrait"`
}

func (req *UpdateVideoRequest) ToProto() *pbv.UpdateVideoRequest {
	return &pbv.UpdateVideoRequest{
		Id:          req.ID,
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
	}
}

// ToProto - OwnerIDVideoRequest
func (req *OwnerIDVideosRequest) ToProto() *pbv.OwnerIDRequest {
	return &pbv.OwnerIDRequest{
		OwnerId: req.OwnerID,
	}
}

// ToProto - NewVideoRequest
func (req *NewVideoRequest) ToProto() *pbv.CreateVideoRequest {
	return &pbv.CreateVideoRequest{
		OwnerId:     req.OwnerID,
		Title:       req.Title,
		Description: req.Description,
		VideoOpts: &pbv.VideoOpts{
			Filename:   req.Filename,
			IsPortrait: req.IsPortrait,
		},
	}
}

// DeleteVideoRequest
func (req *DeleteVideoRequest) ToProto() *pbv.DeleteVideoRequest {
	return &pbv.DeleteVideoRequest{
		Id: req.ID,
	}
}

func (v *Varient) ToVideoProto() *pbv.Varient {
	return &pbv.Varient{
		Alt:  v.Alt,
		Path: v.Path,
		Res:  &pbv.Res{X: v.Res[0], Y: v.Res[1]},
	}
}

func (d *Details) ToVideoProto() *pbv.Details {
	varients := make(map[string]*pbv.Varient, len(d.Varients))
	for size, config := range d.Varients {
		varients[size] = config.ToVideoProto()
	}
	return &pbv.Details{
		Filename:   d.Filename,
		IsPortrait: d.IsPortrait,
		Varients:   varients,
	}
}

func (f *FetchVideoRequest) ToProto() *pbv.IDRequest {
	return &pbv.IDRequest{
		Id: f.ID,
	}
}

type VideoAdapter interface {
	GetVideosURL() string
	UploadVideo(w http.ResponseWriter, r *http.Request)
	UpdateVideo(w http.ResponseWriter, r *http.Request)
	DeleteVideo(w http.ResponseWriter, r *http.Request)
	FetchVideoByID(w http.ResponseWriter, r *http.Request)
	FetchVideos(w http.ResponseWriter, r *http.Request)
	FetchVideosByOwnerID(w http.ResponseWriter, r *http.Request)
}
