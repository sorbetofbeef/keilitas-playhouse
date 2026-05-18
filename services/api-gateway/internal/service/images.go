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
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

type imageService struct {
	imagesURL string
	timeout   time.Duration
}

func newImageService() *imageService {
	return &imageService{
		imagesURL: env.GetString("IMAGE_SERVICE_URL", "image-service:9095"),
		timeout:   time.Second * 5,
	}
}

func (h *imageService) GetImagesURL() string {
	return h.imagesURL
}

func (h *imageService) UploadImage(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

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

	imageService, err := grpcclients.NewGRPCImageService(h.imagesURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCImageService").Write(w)
		return
	}
	defer imageService.Close()
	log.Printf("gRPC client for image-service listening on: %s", h.imagesURL)

	var req domain.NewImageRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		errors.New(errors.Request, err, "json.NewDecoder.Decode").Write(w)
		return
	}
	defer func() {
		if err := r.Body.Close(); err != nil {
			errors.New(errors.Internal, err, "r.Body.Close").Write(w)
			cancel()
			return
		}
	}()

	claimsMap, ok := mw.GetClaimsFromContext(ctx)
	if !ok {
		errors.New(errors.Authorization, nil, "getClaimsFromContext").Write(w)
		return
	}
	ownerID, ok := claimsMap["user_id"]
	if !ok {
		errors.New(errors.Authorization, nil, "claimsMap").Write(w)
		return
	}
	filename := types.GenerateFilename(req.Filename)

	req.OwnerID = ownerID
	req.Filename = filename.String()
	req.IsPortrait = isPortrait

	pbImagesReq := req.ToProto()
	pbRes, err := imageService.Client.CreateImage(ctx, pbImagesReq)
	if err != nil {
		errors.New(errors.API, err, "imageService.Client", "failed to create image").Write(w)
		return
	}
	mediaRes := &domain.NewImageResponse{
		UploadURL: pbRes.GetUploadUrl(),
		ID:        pbRes.GetId(),
		OwnerID:   pbRes.GetOwnerId(),
		Filename:  pbRes.GetFilename(),
		CreatedAt: pbRes.GetCreatedAt().AsTime(),
	}

	log.Printf("Signed URL: %s", mediaRes.UploadURL)

	apiRes := contracts.APIResponse{
		Data: mediaRes,
	}
	if err = jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *imageService) UpdateImage(w http.ResponseWriter, r *http.Request) {
}

func (h *imageService) DeleteImage(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	imageService, err := grpcclients.NewGRPCImageService(h.imagesURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCImageService").Write(w)
		return
	}
	defer imageService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.imagesURL)

	req := domain.DeleteImageRequest{
		ID: r.PathValue("image_id"),
	}
	log.Printf("Deleting image with id: %s", req.ID)

	pbReq := req.ToProto()
	pbRes, err := imageService.Client.DeleteImage(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "imageService.Client.DeleteImage", "failed to delete image").Write(w)
		return
	}

	res := contracts.APIResponse{Data: pbRes.GetFilename()}
	if err := jsn.WriteJSON(w, &res); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *imageService) FetchImages(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	imageService, err := grpcclients.NewGRPCImageService(h.imagesURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCImageService").Write(w)
		return
	}
	defer imageService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.imagesURL)

	pbRes, err := imageService.Client.FetchAllImages(ctx, nil)
	if err != nil {
		errors.New(errors.API, err, "imageService.Client").Write(w)
		return
	}

	pbImages := pbRes.GetImages()

	images := []*domain.ImageModel{}
	for i, p := range pbImages {
		protoImage := domain.NewProtoImage(p.Details)
		details := domain.ParseDetails[domain.ProtoImage](protoImage)
		image := domain.ImageModel{
			ID:          pbImages[i].GetId(),
			OwnerID:     pbImages[i].GetOwnerId(),
			Title:       pbImages[i].GetTitle(),
			Description: pbImages[i].GetDescription(),
			Details:     details,
		}

		log.Printf("Image: %s", image.Title)
		images = append(images, &image)
	}

	apiRes := contracts.APIResponse{
		Data: images,
	}

	if err := jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *imageService) FetchImagesByOwnerID(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	imageService, err := grpcclients.NewGRPCImageService(h.imagesURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCImageService").Write(w)
		return
	}
	defer imageService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.imagesURL)

	claimsMap, ok := mw.GetClaimsFromContext(ctx)
	if !ok {
		errors.New(errors.Authorization, nil, "getClaimsFromContext").Write(w)
		return
	}

	ownerID, ok := claimsMap["user_id"]
	if !ok {
		errors.New(errors.Authorization, nil, "claimsMap").Write(w)
		return
	}

	imagesReq := domain.OwnerIDImagesRequest{
		OwnerID: ownerID,
	}
	pbImagesReq := imagesReq.ToProto()

	pbRes, err := imageService.Client.FetchManyByOwnerID(ctx, pbImagesReq)
	if err != nil {
		errors.New(errors.API, err, "imageService.Client").Write(w)
		return
	}

	pbImages := pbRes.GetImages()

	images := []*domain.ImageModel{}
	for i := range pbImages {
		protoImage := domain.NewProtoImage(pbImages[i].Details)
		details := domain.ParseDetails[domain.ProtoImage](protoImage)
		image := domain.ImageModel{
			ID:          pbImages[i].GetId(),
			OwnerID:     pbImages[i].GetOwnerId(),
			Title:       pbImages[i].GetTitle(),
			Description: pbImages[i].GetDescription(),
			Details:     details,
		}

		log.Printf("Image: %s", image.Title)
		images = append(images, &image)
	}

	apiRes := contracts.APIResponse{
		Data: images,
	}

	log.Printf("Length of images: %d", len(images))
	if err = jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *imageService) FetchImageByID(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	imageService, err := grpcclients.NewGRPCImageService(h.imagesURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCImageService").Write(w)
		return
	}
	defer imageService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.imagesURL)

	var req domain.FetchImageRequest
	req.ID = r.PathValue("image_id")
	pbReq := req.ToProto()

	pbRes, err := imageService.Client.FetchImageByID(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "imageService.Client").Write(w)
		return
	}

	pbImage := pbRes.GetImage()

	protoImage := domain.NewProtoImage(pbImage.Details)
	details := domain.ParseDetails[domain.ProtoImage](protoImage)
	image := domain.ImageModel{
		ID:          pbImage.GetId(),
		OwnerID:     pbImage.GetOwnerId(),
		Title:       pbImage.GetTitle(),
		Description: pbImage.GetDescription(),
		Details:     details,
	}
	log.Printf("Image: %s", image.Title)

	apiRes := contracts.APIResponse{
		Data: &image,
	}

	if err := jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}
