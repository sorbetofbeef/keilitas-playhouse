// Package events
package events

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
)

type UserEventPublisher struct {
	amq *messaging.RabbitMQ
}

func NewUserEventPublisher(amq *messaging.RabbitMQ) *UserEventPublisher {
	return &UserEventPublisher{
		amq: amq,
	}
}

func (p *UserEventPublisher) PublishUserLoggedIn(ctx context.Context, tokens *pba.TokenResponse) error {
	toastEvent := messaging.NotificationEventData{
		OwnerID: tokens.GetTokenPair().GetAccessToken().GetClaims().GetUserId(),
		Level:   "success",
		Message: fmt.Sprintf("%s logged in successfully", tokens.GetTokenPair().GetAccessToken().GetClaims().GetUsername()),
	}

	data, err := json.Marshal(&toastEvent)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}
	message := contracts.AMQPMessage{
		OwnerID: toastEvent.OwnerID,
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.UserEventLoggedIn, &message)
}

func (p *UserEventPublisher) PublishUserRegistered(ctx context.Context, tokens *pba.TokenResponse) error {
	userClaims := tokens.GetTokenPair().GetAccessToken().GetClaims()
	user := messaging.UserEventData{
		ID:        userClaims.GetUserId(),
		Email:     userClaims.GetUserEmail(),
		Username:  userClaims.GetUsername(),
		Role:      userClaims.GetRole(),
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}
	data, err := json.Marshal(&user)
	if err != nil {
		return errors.New(errors.Encoding, err, "json.Marshal")
	}

	message := contracts.AMQPMessage{
		OwnerID: user.ID,
		Data:    data,
	}

	return p.amq.PublishMessage(ctx, messaging.UserExchange, contracts.UserCmdCreate, &message)
}
