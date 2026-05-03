// Package events
package events

import (
	"context"
	"encoding/json"
	"fmt"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
)

type ImageEventPublisher struct {
	amq *messaging.RabbitMQ
}

func NewImageEventPublisher(amq *messaging.RabbitMQ) *ImageEventPublisher {
	return &ImageEventPublisher{
		amq: amq,
	}
}

func (p *ImageEventPublisher) PublishImageUpdated(ctx context.Context, imageRes *images.UpdateImageResponse) error {
	image := imageRes.GetImage()
	payload := messaging.NotificationEventData{
		OwnerID: image.OwnerId,
		Level:   "success",
		Message: fmt.Sprintf("%s updated successfully", image.Title),
	}
	data, err := json.Marshal(&payload)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: image.OwnerId,
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.ImageEventUpdated, &message)
}

func (p *ImageEventPublisher) PublishImageDeleted(ctx context.Context, deleteRes *domain.DeleteResponse) error {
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

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.ImageEventUpdated, &message)
}
