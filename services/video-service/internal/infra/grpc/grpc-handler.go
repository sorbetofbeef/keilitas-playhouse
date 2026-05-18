package grpc

import (
	"context"
	"log"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-service/internal/domain"
	pbv "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type videosgRPCHandler struct {
	pbv.UnimplementedVideoServiceServer
	service domain.VideoService
	// publisher *events.VideoEventPublisher
}

func NewgRPCHandler(server *grpc.Server, service domain.VideoService) *videosgRPCHandler {
	handler := videosgRPCHandler{
		service: service,
		// publisher: publisher,
	}

	pbv.RegisterVideoServiceServer(server, &handler)
	return &handler
}

func (h *videosgRPCHandler) CreateVideo(ctx context.Context, req *pbv.CreateVideoRequest) (*pbv.CreateVideoResponse, error) {
	ownerID := req.GetOwnerId()
	title := req.GetTitle()
	description := req.GetDescription()
	videoOpts := req.GetVideoOpts()
	res, err := h.service.CreateVideo(ctx, &domain.CreateVideoRequest{
		OwnerID:     ownerID,
		Title:       title,
		Description: description,
		Details: &types.Details{
			IsPortrait: videoOpts.GetIsPortrait(),
			Filename:   videoOpts.GetFilename(),
		},
	})
	if err != nil {
		return nil, status.Errorf(codes.Internal, "grpc handler failed: %v", err)
	}

	pbRes := res.ToProto()
	return pbRes, nil
}

func (h *videosgRPCHandler) FetchAllVideos(ctx context.Context, req *pbv.AllVideosRequest) (*pbv.VideosResponse, error) {
	videos, err := h.service.FetchAllVideos(ctx)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC handler failed: %v", err)
	}

	many := []*pbv.Video{}
	for i := range videos {
		many = append(many, videos[i].ToProto())
	}

	return &pbv.VideosResponse{
		Videos: many,
	}, nil
}

func (h *videosgRPCHandler) FetchVideoByID(ctx context.Context, req *pbv.IDRequest) (*pbv.VideoResponse, error) {
	videoID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}

	video, err := h.service.FetchVideoByID(ctx, videoID)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchVideoByID handler failed: %v", err)
	}

	return &pbv.VideoResponse{
		Video: video.ToProto(),
	}, nil
}

func (h *videosgRPCHandler) FetchManyByOwnerID(ctx context.Context, req *pbv.OwnerIDRequest) (*pbv.VideosResponse, error) {
	videosOwnerID := req.GetOwnerId()

	videos, err := h.service.FetchVideosByOwnerID(ctx, videosOwnerID)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchVideoByOwnerID handler failed: %v", err)
	}

	pbVideos := []*pbv.Video{}
	for i := range videos {
		log.Printf("Video: %s", videos[i].Title)
		pbVideos = append(pbVideos, videos[i].ToProto())
	}
	pbRes := pbv.VideosResponse{
		Videos: pbVideos,
	}
	return &pbRes, nil
}

func (h *videosgRPCHandler) UpdateVideo(ctx context.Context, req *pbv.UpdateVideoRequest) (*pbv.UpdateVideoResponse, error) {
	videosID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}
	ownerID := req.GetOwnerId()
	title := req.GetTitle()
	description := req.GetDescription()
	video := &domain.VideoModel{
		ID:          videosID,
		OwnerID:     ownerID,
		Title:       title,
		Description: description,
	}

	video, err = h.service.UpdateVideo(ctx, video)
	if err != nil {
		return nil, err
	}
	pbVideo := video.ToProto()
	pbRes := &pbv.UpdateVideoResponse{
		Video: pbVideo,
	}

	// if err := h.publisher.PublishVideoUpdated(ctx, pbRes); err != nil {
	// 	return nil, err
	// }

	return pbRes, nil
}

func (h *videosgRPCHandler) DeleteVideo(ctx context.Context, req *pbv.DeleteVideoRequest) (*pbv.DeleteVideoResponse, error) {
	videosID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}

	deleteRes, err := h.service.DeleteVideo(ctx, videosID)
	if err != nil {
		return nil, err
	}

	pbRes := deleteRes.ToProto()

	// if err := h.publisher.PublishVideoDeleted(ctx, deleteRes); err != nil {
	// 	return nil, err
	// }

	return pbRes, nil
}
