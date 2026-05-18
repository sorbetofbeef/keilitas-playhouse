package service

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"strings"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/domain"
	grpcclients "github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/grpc"
	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/mw"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	jsn "github.com/sorbetofbeef/keilitas-playhouse/shared/json"
	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

type userService struct {
	usersURL string
	timeout  time.Duration
}

func newUserService() *userService {
	return &userService{
		usersURL: env.GetString("USER_SERVICE_URL", "user-service:9093"),
		timeout:  time.Second * 5,
	}
}

func (h *userService) GetUserURL() string {
	return h.usersURL
}

func (h *userService) UpdateUser(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	// Create gRPC client for user-service
	usersService, err := grpcclients.NewGRPCUserService(h.usersURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCUserService").Write(w)
		return
	}
	defer usersService.Close()
	log.Printf("gRPC client for user-service listening on: %s", h.usersURL)

	claimsMap, ok := mw.GetClaimsFromContext(ctx)
	if !ok {
		errors.New(errors.Authorization, nil, "getClaimsFromContext").Write(w)
		return
	}
	var req domain.UpdateUserRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		errors.New(errors.Request, err, "json.NewDecoder.Decode").Write(w)
		return
	}

	req.Role = contracts.User
	req.ID = claimsMap["user_id"]

	if req.Filename != "" {
		var isPortrait bool
		orientation := r.URL.Query().Get("orientation")
		if orientation == "" {
			errors.New(errors.Request, nil, "r.URL.Query", "orientation url parameter required").Write(w)
			return
		}
		orientation = strings.ToLower(orientation)
		orientation = strings.Trim(orientation, " ")
		if orientation == "portrait" {
			isPortrait = true
		} else {
			isPortrait = false
		}
		f := types.GenerateFilename(req.Filename)
		req.IsPortrait = isPortrait
		req.Filename = f.String()
	}

	pbReq := req.ToProto()
	pbRes, err := usersService.Client.UpdateUser(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "userService.Client.UpdateUser").Write(w)
		return
	}

	httpRes := contracts.APIResponse{Data: pbRes}
	log.Printf("Sending response to client\n")
	if err := jsn.WriteJSON(w, &httpRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *userService) FetchUser(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	claimsMap, ok := mw.GetClaimsFromContext(ctx)
	if !ok {
		errors.New(errors.Authorization, nil, "getClaimsFromContext").Write(w)
		return
	}

	userID := claimsMap["user_id"]

	// Create gRPC client for user-service
	userService, err := grpcclients.NewGRPCUserService(h.usersURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCAuthService").Write(w)
		return
	}
	defer userService.Close()
	log.Printf("gRPC client for user-service listening on: %s", h.usersURL)

	pbReq := pbu.IDRequest{
		Id: userID,
	}

	pbRes, err := userService.Client.FetchUserByID(ctx, &pbReq)
	if err != nil {
		errors.New(errors.API, err, "userService.Client.FetchUserByID").Write(w)
		return
	}
	user := pbRes.GetUser()

	httpRes := contracts.APIResponse{
		Data: user,
	}

	if err := jsn.WriteJSON(w, &httpRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *userService) DeleteUser(w http.ResponseWriter, r *http.Request) {
}

func (h *userService) FetchAccountSettings(w http.ResponseWriter, r *http.Request) {
}

func (h *userService) UpdateAccountSettings(w http.ResponseWriter, r *http.Request) {
}
