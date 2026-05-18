// Package events
package events

import (
	"context"
	"encoding/json"
	"fmt"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
)

type VideoEventPublisher struct {
	amq *messaging.RabbitMQ
}

func NewVideoEventPublisher(amq *messaging.RabbitMQ) *VideoEventPublisher {
	return &VideoEventPublisher{
		amq: amq,
	}
}

func (p *VideoEventPublisher) PublishVideoUpdated(ctx context.Context, videoRes *videos.UpdateVideoResponse) error {
	video := videoRes.GetVideo()
	payload := messaging.NotificationEventData{
		OwnerID: video.OwnerId,
		Level:   "success",
		Message: fmt.Sprintf("%s updated successfully", video.Title),
	}
	data, err := json.Marshal(&payload)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: video.OwnerId,
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.VideoEventUpdated, &message)
}

func (p *VideoEventPublisher) PublishVideoDeleted(ctx context.Context, deleteRes *domain.DeleteVideoResponse) error {
	payload := messaging.NotificationEventData{
		OwnerID: deleteRes.OwnerID,
		Level:   "success",
		Message: fmt.Sprintf("Deleted %s successfully", deleteRes.Title),
	}
	data, err := json.Marshal(&payload)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: payload.OwnerID,
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.VideoEventUpdated, &message)
}
