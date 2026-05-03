package events

import (
	"context"
	"encoding/json"
	"fmt"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type ProcessorConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.ImageService
}

func NewImageProcessorConsumer(rabbitmq *messaging.RabbitMQ, service domain.ImageService) *ProcessorConsumer {
	return &ProcessorConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *ProcessorConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, string(messaging.NotifyImagesUpdateImageConfigQueue), func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}
		var payload messaging.ProcessorResponseData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.ImageCmdUpdateConfig:
			{
				if err := c.handleProcessImage(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessImage")
				}
			}
		}
		return nil
	})
}

func (c *ProcessorConsumer) handleProcessImage(ctx context.Context, payload *messaging.ProcessorResponseData) error {
	image := domain.ImageConfig{
		ID:         payload.ID,
		OwnerID:    payload.OwnerID,
		Filename:   payload.Filename,
		IsPortrait: payload.IsPortrait,
		Config:     make(map[string]*domain.Config, len(payload.Images)),
	}

	for size, config := range payload.Images {
		image.Config[size] = &domain.Config{
			Alt:  config.Alt,
			Path: config.Path,
			Res:  config.Res,
		}
	}

	imageModel, err := c.service.UpdateProcessedImage(ctx, &image)
	if err != nil {
		return errors.New(errors.API, err, "c.service.UpdateProcessedImage")
	}

	eventMsg := messaging.NotificationEventData{
		OwnerID: imageModel.OwnerID,
		Level:   "success",
		Message: fmt.Sprintf("%s created successfully", imageModel.Title),
	}

	data, err := json.Marshal(&eventMsg)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: payload.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.ImageEventCreated, &message)
}
