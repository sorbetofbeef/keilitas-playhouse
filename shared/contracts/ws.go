package contracts

import "encoding/json"

// WSMessage is the message structure for the WebSocket.
type WSMessage struct {
	Type string `json:"type"`
	Data any    `json:"data"`
}

type WSCreatorMessage struct {
	Type string          `json:"type"`
	Data json.RawMessage `json:"data"`
}

type WSUserMessage struct {
	Type string          `json:"type"`
	Data json.RawMessage `json:"data"`
}

type WSAuthMessage struct {
	Type string          `json:"type"`
	Data json.RawMessage `json:"data"`
}
