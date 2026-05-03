// Package events
package events

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	amqp "github.com/rabbitmq/amqp091-go"
	"go.mongodb.org/mongo-driver/v2/bson"

	"github.com/sorbetofbeef/keilitas-playhouse/services/auth-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type UserConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.AuthService
}

func NewUserConsumer(rabbitmq *messaging.RabbitMQ, service domain.AuthService) *UserConsumer {
	return &UserConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *UserConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, string(messaging.UpdateUserRequestQueue), func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		var payload messaging.UpdateUserRequest
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			return errors.New(errors.Decoding, err, "json.Unmarshal")
		}

		switch msg.RoutingKey {
		case contracts.UserCmdUpdate:
			if err := c.handleUpdateUser(ctx, &payload); err != nil {
				return errors.New(errors.API, err, "c.handleUpdateUser")
			}
		}

		return nil
	})
}

func (c *UserConsumer) handleUpdateUser(ctx context.Context, payload *messaging.UpdateUserRequest) error {
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()
	id, err := bson.ObjectIDFromHex(payload.ID)
	if err != nil {
		return errors.New(errors.Encoding, err, "bson.ObjectIDFromHex")
	}

	req := domain.AuthUser{
		UserID:    id,
		Username:  payload.Username,
		UserEmail: payload.Email,
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}

	user, err := c.service.UpdateAuth(ctx, &req)
	if err != nil {
		return errors.New(errors.API, err, "c.service.UpdateAuth")
	}

	eventData := messaging.NotificationEventData{
		OwnerID: user.UserID.Hex(),
		Level:   "succcess",
		Message: fmt.Sprintf("Updating %s's account succeeded", user.Username),
	}

	data, err := json.Marshal(&eventData)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: user.UserID.Hex(),
		Data:    data,
	}

	return c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.UserEventUpdated, &message)
}
