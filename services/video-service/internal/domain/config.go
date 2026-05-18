package domain

import "github.com/sorbetofbeef/keilitas-playhouse/shared/types"

type UpdateProcessedVideo struct {
	ID       string           `json:"id"`
	Details  *types.Details   `json:"details"`
	Previews []*types.Details `json:"previews"`
}
