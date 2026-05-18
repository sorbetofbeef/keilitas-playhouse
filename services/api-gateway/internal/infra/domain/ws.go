package domain

import (
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

type ImgProcessorWSAdapter interface {
	ImgProcessorWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ)
}

type EventsWSAdapter interface {
	EventsWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ)
}

type VidProcessorWSAdapter interface {
	VidProcessorWebSocket(w http.ResponseWriter, r *http.Request, mq *messaging.RabbitMQ)
}

type WebSocketServer interface {
	VidProcessorWSAdapter
	ImgProcessorWSAdapter
	EventsWSAdapter
}
