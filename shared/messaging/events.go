package messaging

import (
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
)

const (
	CreateUserRequestQueue             = "create_user_request"
	CreateAvatarRequestQueue           = "create_avatar_request"
	UpdateUserRequestQueue             = "update_user_request"
	ProcessImageRequestQueue           = "process_image_request"
	NotifyUsersEventResponseQueue      = "notify_user_event_response"
	NotifyImagesUpdateImageConfigQueue = "notify_images_update_image_config"
	NotifyUsersUpdateAvatarConfigQueue = "notify_users_update_avatar_config"
)

const (
	CreateUserCommand       = "user.cmd.create"
	UpdateUserCommand       = " user.cmd.update"
	ProcessorCommands       = "processor.cmd.*"
	NotifyEvents            = "*.event.*"
	UserAvatarConfigCommand = "user.cmd.update_config"
	ImageConfigCommand      = "image.cmd.update_config"
)

type ImageEventData struct {
	ID          string              `json:"id"`
	OwnerID     string              `json:"owner_id"`
	Alt         string              `json:"alt"`
	ContentType string              `json:"content_type"`
	Filename    string              `json:"filename"`
	IsPortrait  bool                `json:"is_portrait"`
	Sizes       map[string][2]int32 `json:"sizes"`
}

type UpdateEventData struct {
	User         *UpdateUserRequest  `json:"user,omitempty"`
	UpdatedImage *UpdateImageRequest `json:"updated_image,omitempty"`
}

type DeleteRequest struct {
	ID      string `json:"id"`
	OwnerID string `json:"owner_id"`
}

type UpdateImageRequest struct {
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

type Image struct {
	Alt  string   `json:"alt"`
	Path string   `json:"path"`
	Res  [2]int32 `json:"res"`
}

type ProcessorResponseData struct {
	ID         string            `json:"id"`
	IsPortrait bool              `json:"is_portrait"`
	OwnerID    string            `json:"owner_id"`
	Filename   string            `json:"filename"`
	Images     map[string]*Image `json:"images"`
	CreatedAt  time.Time         `json:"created_at"`
	UpdatedAt  time.Time         `json:"updated_at"`
}

type ImageResponseData struct {
	Image *images.Image `json:"image"`
}

type UserResponseData struct {
	User *users.User `json:"user"`
}
