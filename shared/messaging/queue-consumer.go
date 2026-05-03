package messaging

import (
	"context"
	"encoding/json"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type QueueConsumer struct {
	mq      *RabbitMQ
	connMgr *ConnectionManager
	qName   string
}

func NewQueueConsumer(mq *RabbitMQ, connMgr *ConnectionManager, qName string) *QueueConsumer {
	return &QueueConsumer{
		mq:      mq,
		connMgr: connMgr,
		qName:   qName,
	}
}

func (q *QueueConsumer) Start(ctx context.Context) error {
	msgs, err := q.mq.Channel.ConsumeWithContext(ctx, q.qName, "", true, false, false, false, nil)
	if err != nil {
		return errors.New(errors.API, err, "q.mq.Channel.ConsumeWithContext")
	}

	go func() {
		for msg := range msgs {
			var msgBody contracts.AMQPMessage
			if err := json.Unmarshal(msg.Body, &msgBody); err != nil {
				_ = errors.New(errors.Decoding, err, "json.Unmarshal")
				continue
			}
			userID := msgBody.OwnerID
			var payload any
			if msgBody.Data != nil {
				if err := json.Unmarshal(msgBody.Data, &payload); err != nil {
					_ = errors.New(errors.Decoding, err, "json.Unmarshal")
					continue
				}
			}

			clientMsg := contracts.WSMessage{
				Type: msg.RoutingKey,
				Data: payload,
			}

			if err := q.connMgr.SendMessage(userID, clientMsg); err != nil {
				_ = errors.New(errors.API, err, "q.connMgr.SendMessage")
			}

		}
	}()

	return nil
}
