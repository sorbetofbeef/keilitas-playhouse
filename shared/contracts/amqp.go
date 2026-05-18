// Package contracts defines models for shared services
package contracts

// AMQPMessage is the message structure for AMQP.
type AMQPMessage struct {
	OwnerID string `json:"owner_id"`
	Data    []byte `json:"data"`
}

// Routing keys - using consistent event/command patterns
const (
	UserCmdCreate = "user.cmd.create"
	UserCmdUpdate = "user.cmd.update"

	ImgProcessorCmdCreateAvatar  = "processor.cmd.create_avatar"
	ImgProcessorCmdProcessImage  = "processor.cmd.process_image"
	ImgProcessorCmdProcessAvatar = "processor.cmd.process_avatar"
	VidProcessorCmdProcessVideo  = "video-processor.cmd.process_video"

	UserEventLoggedIn = "user.event.logged_in"

	UserEventCreated  = "user.event.created"
	ImageEventCreated = "image.event.created"
	VideoEventCreated = "video.event.created"

	UserEventUpdated  = "user.event.updated"
	ImageEventUpdated = "image.event.updated"
	VideoEventUpdated = "video.event.updated"

	UserCmdUpdateConfig  = "user.cmd.update_config"
	ImageCmdUpdateConfig = "image.cmd.update_config"
	VideoCmdUpdateConfig = "video.cmd.update_config"

	ErrorEventCreated = "errors.event.created"
)
