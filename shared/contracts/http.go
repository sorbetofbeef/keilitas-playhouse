// Package contracts
package contracts

// APIResponse is the response structure for the API.
type APIResponse struct {
	Data  any       `json:"data,omitempty"`
	Error *APIError `json:"error,omitempty"`
}

// APIError is the error structure for the API.
type APIError struct {
	Status     int    `json:"status"`
	StatusText string `json:"statusText"`
	Data       string `json:"data"`
}
