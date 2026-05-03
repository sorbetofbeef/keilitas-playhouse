package main

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

var (
	processorConnMgr = messaging.NewConnectionManager()
	eventsConnMgr    = messaging.NewConnectionManager()
)

func handleProcessorWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ) {
	ctx := r.Context()
	conn, err := processorConnMgr.Upgrade(w, r)
	if err != nil {
		errors.New(errors.API, err, "processorConnMgr.Upgrade", "failed to upgrade processor HTTP connection to a WebSocket connection").Write(w)
		return
	}

	userID := r.URL.Query().Get("userID")
	if userID == "" {
		errors.New(errors.Request, nil, "r.URL.Query.Get", "userID quert parameter is missing").Write(w)
		return
	}

	processorConnMgr.Add(userID, conn)

	defer func() {
		processorConnMgr.Remove(userID)
		if err := conn.Close(); err != nil {
			log.Printf("API ERROR: failed to close WebSocketConnection\nSOURCE: conn.Close\nINFO: %v", err)
			return
		}
	}()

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
		case contracts.ProcessorCmdProcessImage:
			{
				if err := mq.PublishMessage(ctx, messaging.UserExchange, cmdMsg.Type, &contracts.AMQPMessage{
					OwnerID: userID,
					Data:    cmdMsg.Data,
				}); err != nil {
					log.Printf("Error publishing message to rabbit MQ: %v", err)
					return
				}
			}
		case contracts.ProcessorCmdProcessAvatar:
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

func handleEventsWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ) {
	ctx := r.Context()
	conn, err := eventsConnMgr.Upgrade(w, r)
	if err != nil {
		errors.New(errors.API, err, "eventsConnMgr.Upgrade", "failed to upgrade events HTTP connection to a WebSocket connection").Write(w)
		return
	}

	userID := r.URL.Query().Get("userID")
	if userID == "" {
		log.Printf("User ID required as a url query statement")
		http.Error(w, "user ID required", http.StatusBadRequest)
		return
	}

	eventsConnMgr.Add(userID, conn)

	defer func() {
		eventsConnMgr.Remove(userID)
		if err := conn.Close(); err != nil {
			log.Printf("Failed to close connection: %v", err)
			return
		}
	}()

	log.Printf("Adding connection to manager: %s", userID)

	// Initialize queue consumers
	queues := []string{string(messaging.NotifyUsersEventResponseQueue)}

	for i := range queues {
		consumer := messaging.NewQueueConsumer(mq, eventsConnMgr, queues[i])
		if err := consumer.Start(ctx); err != nil {
			log.Printf("failed to start queue: %v", err)
			continue
		}
	}

	for {
		_, msg, err := conn.ReadMessage()
		if err != nil {
			log.Printf("Error reading message: %v", err)
			break
		}

		log.Printf("Message recieved: %s", string(msg))

	}
}
