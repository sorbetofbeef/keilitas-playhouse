package events

import (
	"context"
	"encoding/json"
	"fmt"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type ProcessorConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.VideoService
}

func NewVideoProcessorConsumer(rabbitmq *messaging.RabbitMQ, service domain.VideoService) *ProcessorConsumer {
	return &ProcessorConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *ProcessorConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, string(messaging.NotifyVideosUpdateVideoConfigQueue), func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}
		var payload messaging.VidProcessorResponseData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.VideoCmdUpdateConfig:
			{
				if err := c.handleProcessVideo(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessVideo")
				}
			}
		}
		return nil
	})
}

func (c *ProcessorConsumer) handleProcessVideo(ctx context.Context, payload *messaging.VidProcessorResponseData) error {
	video := domain.UpdateProcessedVideo{
		ID:       payload.ID,
		Details:  payload.Details,
		Previews: payload.Previews,
	}

	videoModel, err := c.service.UpdateProcessedVideo(ctx, &video)
	if err != nil {
		return errors.New(errors.API, err, "c.service.UpdateProcessedVideo")
	}

	eventMsg := messaging.NotificationEventData{
		OwnerID: videoModel.OwnerID,
		Level:   "success",
		Message: fmt.Sprintf("%s created successfully", videoModel.Title),
	}

	data, err := json.Marshal(&eventMsg)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: payload.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.VideoEventCreated, &message)
}
