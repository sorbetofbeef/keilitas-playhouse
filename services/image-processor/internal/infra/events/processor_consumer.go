package events

import (
	"context"
	"encoding/json"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

type ProcessorConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.Processor
}

func NewImageProcessorConsumer(rabbitmq *messaging.RabbitMQ, service domain.Processor) *ProcessorConsumer {
	return &ProcessorConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *ProcessorConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, messaging.ProcessImageRequestQueue, func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}
		var payload messaging.MediaEventData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.ImgProcessorCmdProcessImage:
			{
				if err := c.handleProcessImage(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessImage")
				}
			}
		case contracts.ImgProcessorCmdProcessAvatar:
			{
				if err := c.handleProcessAvatar(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessAvatar")
				}
			}
		}
		return nil
	})
}

func (c *ProcessorConsumer) handleProcessImage(ctx context.Context, payload *messaging.MediaEventData) error {
	contentType := types.ImageContent
	req := domain.ImageOpts{
		ID:          payload.ID,
		OwnerID:     payload.OwnerID,
		Alt:         payload.Alt,
		Filename:    payload.Filename,
		ContentType: &contentType,
		IsPortrait:  payload.IsPortrait,
	}

	config, err := c.service.ProcessImage(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.ProcessImage")
	}

	res := messaging.ImgProcessorResponseData{
		ID:        config.ID.Hex(),
		OwnerID:   config.OwnerID,
		Details:   config.Details,
		CreatedAt: config.CreatedAt.Time(),
		UpdatedAt: config.UpdatedAt.Time(),
	}
	data, err := json.Marshal(&res)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: payload.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.ImageCmdUpdateConfig, &message)
}

func (c *ProcessorConsumer) handleProcessAvatar(ctx context.Context, payload *messaging.MediaEventData) error {
	req := domain.AvatarOpts{
		OwnerID:  payload.OwnerID,
		Alt:      payload.Alt,
		Filename: payload.Filename,
	}

	image, err := c.service.ProcessAvatar(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.ProcessAvatar")
	}

	res := messaging.ImgProcessorResponseData{
		ID:        image.ID.Hex(),
		OwnerID:   image.OwnerID,
		Details:   image.Details,
		CreatedAt: image.CreatedAt.Time(),
		UpdatedAt: image.UpdatedAt.Time(),
	}

	data, err := json.Marshal(&res)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: image.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.UserCmdUpdateConfig, &message)
}
