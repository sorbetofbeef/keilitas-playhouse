package main

import (
	"encoding/json"
	"net/http"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
)

func writeJSON(w http.ResponseWriter, data *contracts.APIResponse, status ...int) error {
	w.Header().Set("Content-Type", "application/json")
	if len(status) > 0 {
		w.WriteHeader(status[0])
	}
	return json.NewEncoder(w).Encode(&data)
}
