package events

import (
	"context"
	"encoding/json"
	"log"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type CreationConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.Processor
}

func NewImageCreationConsumer(rabbitmq *messaging.RabbitMQ, service domain.Processor) *CreationConsumer {
	return &CreationConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *CreationConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, messaging.CreateAvatarRequestQueue, func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}
		var payload messaging.UserEventData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.UserCmdCreate:
			{
				if err := c.handleProcessDefaultAvatar(ctx, &payload); err != nil {
					log.Printf("Failed to handle new image: %v", err)
					return errors.New(errors.API, err, "c.handleProcessDefaultAvatar")
				}
			}
		}
		return nil
	})
}

func (c *CreationConsumer) handleProcessDefaultAvatar(ctx context.Context, payload *messaging.UserEventData) error {
	req := domain.AvatarOpts{
		OwnerID:    payload.ID,
		Alt:        payload.Username,
		IsPortrait: true,
	}

	i, err := c.service.ProcessDefaultAvatar(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.ProcessDefaultAvatar")
	}

	image := messaging.ProcessorResponseData{
		OwnerID:    i.OwnerID,
		IsPortrait: i.IsPortrait,
		Filename:   i.Filename,
		Images:     make(map[string]*messaging.Image, len(i.Images)),
		CreatedAt:  i.CreatedAt.Time(),
		UpdatedAt:  i.UpdatedAt.Time(),
	}
	for size, conf := range i.Images {
		image.Images[size] = &messaging.Image{
			Alt:  conf.Alt,
			Path: conf.Path,
			Res:  conf.Res,
		}
	}

	data, err := json.Marshal(&image)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: image.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.UserCmdUpdateConfig, &message)
}
