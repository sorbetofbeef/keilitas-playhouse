// Package events
package events

import (
	"context"
	"encoding/json"
	"fmt"
	"log"

	amqp "github.com/rabbitmq/amqp091-go"
	"go.mongodb.org/mongo-driver/v2/bson"

	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type AuthConsumer struct {
	rabbitmq *messaging.RabbitMQ
	service  domain.UserService
}

func NewAuthConsumer(rabbitmq *messaging.RabbitMQ, service domain.UserService) *AuthConsumer {
	return &AuthConsumer{
		rabbitmq: rabbitmq,
		service:  service,
	}
}

func (c *AuthConsumer) Listen(ctx context.Context) error {
	return c.rabbitmq.ConsumeMessages(ctx, string(messaging.CreateUserRequestQueue), func(ctx context.Context, msg amqp.Delivery) error {
		var message contracts.AMQPMessage
		if err := json.Unmarshal(msg.Body, &message); err != nil {
			log.Printf("Failed to unmarshal message: %v", err)
			return err
		}

		var payload messaging.UserEventData
		if err := json.Unmarshal(message.Data, &payload); err != nil {
			log.Printf("Failed to unmarshal payload: %v", err)
			return err
		}

		switch msg.RoutingKey {
		case contracts.UserCmdCreate:
			log.Printf("User Service Hit: %s", msg.RoutingKey)
			if err := c.handleRegisterUser(ctx, &payload); err != nil {
				log.Printf("Failed to handle trip accepted: %v", err)
				return err
			}
		}

		return nil
	})
}

func (c *AuthConsumer) handleRegisterUser(ctx context.Context, payload *messaging.UserEventData) error {
	id, err := bson.ObjectIDFromHex(payload.ID)
	if err != nil {
		return err
	}
	req := domain.CreateUserRequest{
		ID:        id,
		Email:     payload.Email,
		Username:  payload.Username,
		CreatedAt: bson.NewDateTimeFromTime(payload.CreatedAt),
		UpdatedAt: bson.NewDateTimeFromTime(payload.UpdatedAt),
	}
	res, err := c.service.CreateUser(ctx, &req)
	if err != nil {
		return err
	}

	eventData := messaging.NotificationEventData{
		OwnerID: res.ID.Hex(),
		Level:   "success",
		Message: fmt.Sprintf("%s's account created. Welcome!", res.Username),
	}

	data, err := json.Marshal(&eventData)
	if err != nil {
		return err
	}
	message := contracts.AMQPMessage{
		OwnerID: req.ID.Hex(),
		Data:    data,
	}

	if err := c.rabbitmq.PublishMessage(ctx, messaging.UserExchange, contracts.UserEventCreated, &message); err != nil {
		return err
	}

	return nil
}
