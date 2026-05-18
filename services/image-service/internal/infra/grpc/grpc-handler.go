package grpc

import (
	"context"
	"log"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/infra/events"
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
	"go.mongodb.org/mongo-driver/v2/bson"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type imagesgRPCHandler struct {
	pbi.UnimplementedImageServiceServer
	service   domain.ImageService
	publisher *events.ImageEventPublisher
}

func NewgRPCHandler(server *grpc.Server, publisher *events.ImageEventPublisher, service domain.ImageService) *imagesgRPCHandler {
	handler := imagesgRPCHandler{
		service:   service,
		publisher: publisher,
	}

	pbi.RegisterImageServiceServer(server, &handler)
	return &handler
}

func (h *imagesgRPCHandler) CreateImage(ctx context.Context, req *pbi.CreateImageRequest) (*pbi.CreateImageResponse, error) {
	ownerID := req.GetOwnerId()
	title := req.GetTitle()
	description := req.GetDescription()
	imageOpts := req.GetImageOpts()
	res, err := h.service.CreateImage(ctx, &domain.CreateImageRequest{
		OwnerID:     ownerID,
		Title:       title,
		Description: description,
		Details: &types.Details{
			IsPortrait: imageOpts.GetIsPortrait(),
			Filename:   imageOpts.GetFilename(),
		},
	})
	if err != nil {
		return nil, status.Errorf(codes.Internal, "grpc handler failed: %v", err)
	}

	pbRes := res.ToProto()
	return pbRes, nil
}

func (h *imagesgRPCHandler) FetchAllImages(ctx context.Context, req *pbi.AllImagesRequest) (*pbi.ImagesResponse, error) {
	images, err := h.service.FetchAllImages(ctx)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC handler failed: %v", err)
	}

	many := []*pbi.Image{}
	for i := range images {
		many = append(many, images[i].ToProto())
	}

	return &pbi.ImagesResponse{
		Images: many,
	}, nil
}

func (h *imagesgRPCHandler) FetchImageByID(ctx context.Context, req *pbi.IDRequest) (*pbi.ImageResponse, error) {
	imageID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}

	image, err := h.service.FetchImageByID(ctx, imageID)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchImageByID handler failed: %v", err)
	}

	return &pbi.ImageResponse{
		Image: image.ToProto(),
	}, nil
}

func (h *imagesgRPCHandler) FetchManyByOwnerID(ctx context.Context, req *pbi.OwnerIDRequest) (*pbi.ImagesResponse, error) {
	imagesOwnerID := req.GetOwnerId()

	imagess, err := h.service.FetchImagesByOwnerID(ctx, imagesOwnerID)
	if err != nil {
		return nil, status.Errorf(codes.Internal, "gRPC FetchImageByOwnerID handler failed: %v", err)
	}

	pbImages := []*pbi.Image{}
	for i := range imagess {
		log.Printf("Image: %s", imagess[i].Title)
		pbImages = append(pbImages, imagess[i].ToProto())
	}
	pbRes := pbi.ImagesResponse{
		Images: pbImages,
	}
	return &pbRes, nil
}

func (h *imagesgRPCHandler) UpdateImage(ctx context.Context, req *pbi.UpdateImageRequest) (*pbi.UpdateImageResponse, error) {
	imagesID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}
	ownerID := req.GetOwnerId()
	title := req.GetTitle()
	description := req.GetDescription()
	image := &domain.ImageModel{
		ID:          imagesID,
		OwnerID:     ownerID,
		Title:       title,
		Description: description,
	}

	image, err = h.service.UpdateImage(ctx, image)
	if err != nil {
		return nil, err
	}
	pbImage := image.ToProto()
	pbRes := &pbi.UpdateImageResponse{
		Image: pbImage,
	}

	if err := h.publisher.PublishImageUpdated(ctx, pbRes); err != nil {
		return nil, err
	}

	return pbRes, nil
}

func (h *imagesgRPCHandler) DeleteImage(ctx context.Context, req *pbi.DeleteImageRequest) (*pbi.DeleteImageResponse, error) {
	imagesID, err := bson.ObjectIDFromHex(req.GetId())
	if err != nil {
		return nil, err
	}

	deleteRes, err := h.service.DeleteImage(ctx, imagesID)
	if err != nil {
		return nil, err
	}

	pbRes := deleteRes.ToProto()

	if err := h.publisher.PublishImageDeleted(ctx, deleteRes); err != nil {
		return nil, err
	}

	return pbRes, nil
}
