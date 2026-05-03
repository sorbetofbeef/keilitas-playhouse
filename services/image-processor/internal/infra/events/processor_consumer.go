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
		var payload messaging.ImageEventData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.ProcessorCmdProcessImage:
			{
				if err := c.handleProcessImage(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessImage")
				}
			}
		case contracts.ProcessorCmdProcessAvatar:
			{
				if err := c.handleProcessAvatar(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessAvatar")
				}
			}
		}
		return nil
	})
}

func (c *ProcessorConsumer) handleProcessImage(ctx context.Context, payload *messaging.ImageEventData) error {
	contentType := types.ImageContent
	sizes := domain.GetDefaultImageSizes()
	req := domain.ImageOpts{
		ID:          payload.ID,
		OwnerID:     payload.OwnerID,
		Alt:         payload.Alt,
		Filename:    payload.Filename,
		ContentType: &contentType,
		IsPortrait:  payload.IsPortrait,
		Sizes:       sizes,
	}

	config, err := c.service.ProcessImage(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.ProcessImage")
	}

	res := messaging.ProcessorResponseData{
		ID:         config.ID.Hex(),
		OwnerID:    config.OwnerID,
		Filename:   config.Filename,
		IsPortrait: config.IsPortrait,
		Images:     make(map[string]*messaging.Image),
		CreatedAt:  config.CreatedAt.Time(),
		UpdatedAt:  config.UpdatedAt.Time(),
	}

	for size, conf := range config.Images {
		res.Images[size] = &messaging.Image{
			Alt:  conf.Alt,
			Path: conf.Path,
			Res:  conf.Res,
		}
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

func (c *ProcessorConsumer) handleProcessAvatar(ctx context.Context, payload *messaging.ImageEventData) error {
	req := domain.AvatarOpts{
		OwnerID:  payload.OwnerID,
		Alt:      payload.Alt,
		Filename: payload.Filename,
	}

	image, err := c.service.ProcessAvatar(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.ProcessAvatar")
	}

	res := messaging.ProcessorResponseData{
		ID:         image.ID.Hex(),
		OwnerID:    image.OwnerID,
		Filename:   image.Filename,
		IsPortrait: image.IsPortrait,
		Images:     make(map[string]*messaging.Image),
		CreatedAt:  image.CreatedAt.Time(),
		UpdatedAt:  image.UpdatedAt.Time(),
	}
	for size, conf := range image.Images {
		res.Images[size] = &messaging.Image{
			Alt:  conf.Alt,
			Path: conf.Path,
			Res:  conf.Res,
		}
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
