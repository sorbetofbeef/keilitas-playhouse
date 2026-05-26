package messaging

import (
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

const (
	CreateUserRequestQueue             = "create_user_request"
	CreateAvatarRequestQueue           = "create_avatar_request"
	UpdateUserRequestQueue             = "update_user_request"
	ProcessImageRequestQueue           = "process_image_request"
	ProcessVideoRequestQueue           = "process_video_request"
	NotifyUserEventResponseQueue       = "notify_user_event_response"
	NotifyVideoEventResponseQueue      = "notify_video_event_response"
	NotifyImageEventResponseQueue      = "notify_image_event_response"
	NotifyImagesUpdateImageConfigQueue = "notify_images_update_image_config"
	NotifyVideosUpdateVideoConfigQueue = "notify_videos_update_video_config"
	NotifyUsersUpdateAvatarConfigQueue = "notify_users_update_avatar_config"
)

const (
	CreateUserCommand       = "user.cmd.create"
	UpdateUserCommand       = " user.cmd.update"
	ImageProcessorCommands  = "processor.cmd.*"
	VideoProcessorCommands  = "video-processor.cmd.*"
	UserEvents              = "user.event.*"
	VideoEvents             = "video.event.*"
	ImageEvents             = "image.event.*"
	UserAvatarConfigCommand = "user.cmd.update_config"
	ImageConfigCommand      = "image.cmd.update_config"
	VideoConfigCommand      = "video.cmd.update_config"
)

type MediaEventData struct {
	ID          string `json:"id"`
	OwnerID     string `json:"owner_id"`
	Alt         string `json:"alt"`
	ContentType string `json:"content_type"`
	Filename    string `json:"filename"`
	IsPortrait  bool   `json:"is_portrait"`
}

type UpdateEventData struct {
	User         *UpdateUserRequest `json:"user,omitempty"`
	UpdatedImage *UpdateMediaData   `json:"updated_image,omitempty"`
	UpdatedVideo *UpdateMediaData   `json:"updated_video,omitempty"`
}

type DeleteMediaRequest struct {
	ID      string `json:"id"`
	OwnerID string `json:"owner_id"`
}

type UpdateMediaData struct {
	ID      string `json:"id"`
	OwnerID string `json:"owner_id"`
	Alt     string `json:"alt"`
}

type UpdateUserRequest struct {
	ID           string      `json:"id,omitempty"`
	Username     string      `json:"username,omitempty"`
	Email        string      `json:"email,omitempty"`
	AvatarUpdate *AvatarOpts `json:"avatar_update,omitempty"`
}

type NotificationEventData struct {
	OwnerID string `json:"owner_id"`
	Level   string `json:"level"`
	Message string `json:"message"`
}

type AvatarOpts struct {
	Filename   string `json:"filename"`
	IsPortrait bool   `json:"is_portrait"`
	UploadURL  string `json:"upload_url"`
}

type UserEventData struct {
	ID         string      `json:"id"`
	Email      string      `json:"email"`
	Username   string      `json:"username"`
	Password   string      `json:"password,omitempty"`
	AboutMe    string      `json:"about_me,omitempty"`
	Role       string      `json:"role,omitempty"`
	AvatarOpts *AvatarOpts `json:"avatar_opts"`
	CreatedAt  time.Time   `json:"created_at"`
	UpdatedAt  time.Time   `json:"updated_at"`
}

type VidProcessorResponseData struct {
	ID        string           `json:"id"`
	OwnerID   string           `json:"owner_id"`
	Details   *types.Details   `json:"details"`
	Previews  []*types.Details `json:"previews"`
	CreatedAt time.Time        `json:"created_at"`
	UpdatedAt time.Time        `json:"updated_at"`
}

type ImgProcessorResponseData struct {
	ID        string         `json:"id"`
	OwnerID   string         `json:"owner_id"`
	Details   *types.Details `json:"details"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
}

type VideoResponseData struct {
	Video *videos.Video `json:"video"`
}

type ImageResponseData struct {
	Image *images.Image `json:"image"`
}

type UserResponseData struct {
	User *users.User `json:"user"`
}
