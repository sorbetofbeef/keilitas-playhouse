package ws

import (
	"log"
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type eventsConnMgr struct {
	conn *messaging.ConnectionManager
}

func NewEventsConnMgr() *eventsConnMgr {
	return &eventsConnMgr{
		conn: messaging.NewConnectionManager(),
	}
}

func (ws *eventsConnMgr) EventsWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ) {
	ctx := r.Context()
	conn, err := ws.conn.Upgrade(w, r)
	if err != nil {
		errors.New(errors.API, err, "ws.conn.Upgrade", "failed to upgrade events HTTP connection to a WebSocket connection").Write(w)
		return
	}

	userID := r.URL.Query().Get("userID")
	if userID == "" {
		log.Printf("User ID required as a url query statement")
		http.Error(w, "user ID required", http.StatusBadRequest)
		return
	}

	ws.conn.Add(userID, conn)

	defer func() {
		ws.conn.Remove(userID)
		if err := conn.Close(); err != nil {
			log.Printf("Failed to close connection: %v", err)
			return
		}
	}()

	log.Printf("Adding connection to manager: %s", userID)

	// Initialize queue consumers
	queues := []string{string(messaging.NotifyUsersEventResponseQueue)}

	for i := range queues {
		consumer := messaging.NewQueueConsumer(mq, ws.conn, queues[i])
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
