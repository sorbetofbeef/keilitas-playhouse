package events

import (
	"context"
	"encoding/json"
	"fmt"
	"log"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type AvatarConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.UserService
}

func NewAvatarConsumer(rabbitmq *messaging.RabbitMQ, service domain.UserService) *AvatarConsumer {
	return &AvatarConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *AvatarConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, string(messaging.NotifyUsersUpdateAvatarConfigQueue), func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}
		var payload messaging.ProcessorResponseData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.UserCmdUpdateConfig:
			{
				log.Printf("User Service hit with routing key: %s", msg.RoutingKey)
				if err := c.handleProcessedAvatar(ctx, &payload); err != nil {
					return errors.New(errors.API, err, "c.handleProcessedAvatar")
				}
			}
		}
		return nil
	})
}

func (c *AvatarConsumer) handleProcessedAvatar(ctx context.Context, payload *messaging.ProcessorResponseData) error {
	req := domain.AvatarConfig{
		OwnerID:    payload.OwnerID,
		Filename:   payload.Filename,
		IsPortrait: payload.IsPortrait,
		Config:     make(map[string]*domain.Config, len(payload.Images)),
	}
	for size, c := range payload.Images {
		req.Config[size] = &domain.Config{
			Path: c.Path,
			Alt:  c.Alt,
			Res:  c.Res,
		}
	}

	user, err := c.service.UpdateProcessedAvatar(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.UpdateProcessedAvatar")
	}

	toastEvent := messaging.NotificationEventData{
		OwnerID: user.ID.Hex(),
		Level:   "success",
		Message: fmt.Sprintf("Avatar successfully processed for %s", user.Username),
	}

	data, err := json.Marshal(&toastEvent)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: payload.OwnerID,
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.UserEventUpdated, &message)
}
