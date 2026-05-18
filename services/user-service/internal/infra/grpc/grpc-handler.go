package grpc

import (
	"context"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/infra/events"
	pb "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type usergRPCHandler struct {
	pb.UnimplementedUserServiceServer
	service   domain.UserService
	publisher *events.AuthCmdPublisher
}

func NewgRPCHandler(server *grpc.Server, publisher *events.AuthCmdPublisher, service domain.UserService) *usergRPCHandler {
	handler := usergRPCHandler{
		service:   service,
		publisher: publisher,
	}

	pb.RegisterUserServiceServer(server, &handler)
	return &handler
}

func (h *usergRPCHandler) FetchAllUsers(ctx context.Context, req *pb.AllRequest) (*pb.UsersResponse, error) {
	users, err := h.service.FetchAllUsers(ctx)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC handler failed: %v", err)
	}

	protoUsers := make([]*pb.User, len(users))
	for i := range users {
		protoUsers = append(protoUsers, users[i].ToProto())
	}

	return &pb.UsersResponse{
		Users: protoUsers,
	}, nil
}

func (h *usergRPCHandler) FetchUserByID(ctx context.Context, req *pb.IDRequest) (*pb.UserResponse, error) {
	userID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}

	user, err := h.service.FetchUserByID(ctx, userID)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchUserByID handler failed: %v", err)
	}

	return &pb.UserResponse{
		User: user.ToProto(),
	}, nil
}

func (h *usergRPCHandler) FetchUserByEmail(ctx context.Context, req *pb.EmailRequest) (*pb.UserResponse, error) {
	userEmail := req.GetEmail()

	user, err := h.service.FetchUserByEmail(ctx, userEmail)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchUserByEmail handler failed: %v", err)
	}

	return &pb.UserResponse{
		User: user.ToProto(),
	}, nil
}

func (h *usergRPCHandler) UpdateUser(ctx context.Context, req *pb.UpdateRequest) (*pb.UpdateUserResponse, error) {
	id, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC UpdateUser handler failed: %v", err)
	}

	user := domain.UserModel{
		ID:       id,
		Email:    req.GetEmail(),
		Username: req.GetUsername(),
		AboutMe:  req.GetAboutMe(),
		AvatarConfig: &types.Details{
			Filename:   req.GetAvatarOpts().GetFilename(),
			IsPortrait: req.GetAvatarOpts().GetIsPortrait(),
		},
		UpdatedAt: bson.NewDateTimeFromTime(time.Now()),
	}
	res, err := h.service.UpdateUser(ctx, &user)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "UpdateUser service failed: %v", err)
	}

	u := res.User
	pbRes := pb.UpdateUserResponse{
		Id:       u.ID.Hex(),
		Username: u.Username,
		Email:    u.Email,
		Avatar: &pb.AvatarUpdate{
			OwnerId:    u.ID.Hex(),
			Filename:   u.AvatarConfig.Filename,
			IsPortrait: u.AvatarConfig.IsPortrait,
			UploadUrl:  res.UploadURL,
		},
	}

	if err := h.publisher.PublishUserUpdated(ctx, &pbRes); err != nil {
		return nil, status.Errorf(codes.Internal, "Failed to publish user updated message to broker: %v", err)
	}

	return &pbRes, nil
}
