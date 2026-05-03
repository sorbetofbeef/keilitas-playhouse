// Package events
package events

import (
	"context"
	"encoding/json"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
)

type AuthCmdPublisher struct {
	amq *messaging.RabbitMQ
}

func NewAuthCmdPublisher(amq *messaging.RabbitMQ) *AuthCmdPublisher {
	return &AuthCmdPublisher{
		amq: amq,
	}
}

func (p *AuthCmdPublisher) PublishUserUpdated(ctx context.Context, user *users.UpdateUserResponse) error {
	avatar := user.GetAvatar()
	payload := &messaging.UpdateUserRequest{
		ID:       user.GetId(),
		Username: user.GetUsername(),
		Email:    user.GetEmail(),
		AvatarUpdate: &messaging.AvatarOpts{
			Filename:   avatar.GetFilename(),
			IsPortrait: avatar.GetIsPortrait(),
			UploadURL:  avatar.GetUploadUrl(),
		},
	}
	data, err := json.Marshal(&payload)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: user.GetId(),
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.UserCmdUpdate, &message)
}
