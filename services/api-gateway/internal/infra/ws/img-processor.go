package ws

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type imgProcessorConnMgr struct {
	conn *messaging.ConnectionManager
}

func NewImgProcessorConnMgr() *imgProcessorConnMgr {
	return &imgProcessorConnMgr{
		conn: messaging.NewConnectionManager(),
	}
}

func (ws *imgProcessorConnMgr) ImgProcessorWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ) {
	ctx := r.Context()
	conn, err := ws.conn.Upgrade(w, r)
	if err != nil {
		errors.New(errors.API, err, "ws.conn.Upgrade", "failed to upgrade processor HTTP connection to a WebSocket connection").Write(w)
		return
	}

	userID := r.URL.Query().Get("userID")
	if userID == "" {
		errors.New(errors.Request, nil, "r.URL.Query.Get", "userID quert parameter is missing").Write(w)
		return
	}

	ws.conn.Add(userID, conn)

	defer func() {
		ws.conn.Remove(userID)
		if err := conn.Close(); err != nil {
			log.Printf("API ERROR: failed to close WebSocketConnection\nSOURCE: conn.Close\nINFO: %v", err)
			return
		}
	}()

	// Initialize queue consumers
	queues := []string{string(messaging.NotifyImageEventResponseQueue)}

	for i := range queues {
		consumer := messaging.NewQueueConsumer(mq, ws.conn, queues[i])
		if err := consumer.Start(ctx); err != nil {
			log.Printf("failed to start queue: %v", err)
			continue
		}
	}

	log.Printf("Adding connection to manager: %s", userID)

	for {
		_, msg, err := conn.ReadMessage()
		if err != nil {
			log.Printf("Error reading message: %v", err)
			break
		}

		type cmdMessage struct {
			Type string          `json:"type"`
			Data json.RawMessage `json:"data"`
		}

		var cmdMsg cmdMessage
		if err := json.Unmarshal(msg, &cmdMsg); err != nil {
			log.Printf("Error unmarshalling data: %v", err)
			return
		}

		switch cmdMsg.Type {
		case contracts.ImgProcessorCmdProcessImage:
			{
				if err := mq.PublishMessage(ctx, messaging.UserExchange, cmdMsg.Type, &contracts.AMQPMessage{
					OwnerID: userID,
					Data:    cmdMsg.Data,
				}); err != nil {
					log.Printf("Error publishing message to rabbit MQ: %v", err)
					return
				}
			}
		case contracts.ImgProcessorCmdProcessAvatar:
			{
				if err := mq.PublishMessage(ctx, messaging.UserExchange, cmdMsg.Type, &contracts.AMQPMessage{
					OwnerID: userID,
					Data:    cmdMsg.Data,
				}); err != nil {
					log.Printf("Error publishing message to rabbit MQ: %v", err)
					return
				}
			}
		default:
			log.Printf("Unknown message type: %s", cmdMsg.Type)
		}
	}
}
