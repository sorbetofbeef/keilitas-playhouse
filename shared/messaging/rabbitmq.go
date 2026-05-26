// Package messaging
package messaging

import (
	"context"
	"encoding/json"
	"log"

	amqp "github.com/rabbitmq/amqp091-go"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

const (
	UserExchange = "user"
)

type RabbitMQ struct {
	conn    *amqp.Connection
	Channel *amqp.Channel
}

type MessageHandler func(context.Context, amqp.Delivery) error

// Auth/User exchange
func NewRabbitMQ(uri string) (*RabbitMQ, error) {
	conn, err := amqp.Dial(uri)
	if err != nil {
		return nil, errors.New(errors.API, err, "amqp.Dial")
	}

	ch, err := conn.Channel()
	if err != nil {
		if err := conn.Close(); err != nil {
			return nil, err
		}
		return nil, errors.New(errors.API, err, "conn.Close")
	}

	rmq := RabbitMQ{
		conn:    conn,
		Channel: ch,
	}

	if err := rmq.setupExchangesAndQueues(UserExchange); err != nil {
		if err := rmq.Close(); err != nil {
			return nil, err
		}
		return nil, errors.New(errors.API, err, "rmq.Close")
	}
	return &rmq, nil
}

func (r *RabbitMQ) Close() error {
	if r.conn != nil {
		if err := r.conn.Close(); err != nil {
			return errors.New(errors.API, err, "r.conn.Close")
		}
	}
	if r.Channel == nil {
		if err := r.Channel.Close(); err != nil {
			return errors.New(errors.API, err, "r.Channel.Close")
		}
	}
	return nil
}

func (r *RabbitMQ) PublishMessage(ctx context.Context, exchange string, routingKey string, message *contracts.AMQPMessage) error {
	log.Printf("Publishing message with routing key: %s", routingKey)

	jsonMsg, err := json.Marshal(message)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	if err := r.Channel.PublishWithContext(ctx,
		exchange,   // exchange
		routingKey, // routing key
		false,      // mandatory
		false,      // immediate
		amqp.Publishing{
			ContentType:  "text/plain",
			DeliveryMode: amqp.Persistent,
			Body:         jsonMsg,
		}); err != nil {
		return errors.New(errors.API, err, "r.Channel.PublishWithContext")
	}
	return nil
}

func (r *RabbitMQ) ConsumeMessages(ctx context.Context, qName string, handler MessageHandler) error {
	// Set prefetch count to 1 for fair dispatch
	// This tells RabbitMQ not to give more than one message to a service at a time.
	// The worker will only get the next message after it has acknowledged the previous one.
	err := r.Channel.Qos(
		1,     // prefetchCount: Limit to 1 unacknowledged message per consumer
		0,     // prefetchSize: No specific limit on message size
		false, // global: Apply prefetchCount to each consumer individually
	)
	if err != nil {
		return errors.New(errors.API, err, "r.Channel.Qos")
	}
	msgs, err := r.Channel.ConsumeWithContext(
		ctx,
		qName,
		"",
		false,
		false,
		false,
		false,
		nil,
	)
	if err != nil {
		return errors.New(errors.API, err, "r.Channel.ConsumeWithContext")
	}

	go func() {
		for msg := range msgs {
			log.Printf("Message Recieved: %v", string(msg.Body))
			if err := handler(ctx, msg); err != nil {
				_ = errors.New(errors.API, err, "handler")
				// Nack the message. Set requeue to false to avoid immediate redelivery loops.
				// Consider a dead-letter exchange (DLQ) or a more sophisticated retry mechanism for production.
				if nackErr := msg.Nack(false, false); nackErr != nil {
					_ = errors.New(errors.API, err, "msg.Nack")
				}

				// Continue to the next message
				continue
			}

			// Only Ack if the handler succeeds
			if ackErr := msg.Ack(false); ackErr != nil {
				_ = errors.New(errors.API, err, "msg.Ack")
			}
		}
	}()

	return nil
}

func (r *RabbitMQ) setupExchangesAndQueues(exchange string) error {
	err := r.Channel.ExchangeDeclare(
		exchange,
		"topic",
		true,
		false,
		false,
		false,
		nil,
	)
	if err != nil {
		return errors.New(errors.API, err, "r.Channel.ExchangeDeclare")
	}

	userExchangeEventMap := map[string]string{
		CreateUserRequestQueue:             CreateUserCommand,
		CreateAvatarRequestQueue:           CreateUserCommand,
		UpdateUserRequestQueue:             UpdateUserCommand,
		ProcessImageRequestQueue:           ImageProcessorCommands,
		ProcessVideoRequestQueue:           VideoProcessorCommands,
		NotifyUserEventResponseQueue:       UserEvents,
		NotifyVideoEventResponseQueue:      VideoEvents,
		NotifyImageEventResponseQueue:      ImageEvents,
		NotifyImagesUpdateImageConfigQueue: ImageConfigCommand,
		NotifyUsersUpdateAvatarConfigQueue: UserAvatarConfigCommand,
		NotifyVideosUpdateVideoConfigQueue: VideoConfigCommand,
	}

	for queue, event := range userExchangeEventMap {
		if err := r.declareAndBindQueue(
			queue,
			event,
			exchange,
		); err != nil {
			return errors.New(errors.API, err, "r.declareAndBindQueue")
		}
	}

	return nil
}

func (r *RabbitMQ) declareAndBindQueue(qName string, messageType string, exchange string) error {
	q, err := r.Channel.QueueDeclare(
		qName, // name
		true,  // durable
		false, // delete when unused
		false, // exclusive
		false, // no-wait
		nil,   // arguments
	)
	if err != nil {
		return errors.New(errors.API, err, "r.Channel.QueueDeclare")
	}

	if err := r.Channel.QueueBind(
		q.Name,
		messageType,
		exchange,
		false,
		nil,
	); err != nil {
		return errors.New(errors.API, err, "r.Channel.QueueBind")
	}

	return nil
}
