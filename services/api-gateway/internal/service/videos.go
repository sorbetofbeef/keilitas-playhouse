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

type videoService struct {
	videosURL string
	timeout   time.Duration
}

func newVideoService() *videoService {
	return &videoService{
		videosURL: env.GetString("VIDEO_SERVICE_URL", "video-service:9096"),
		timeout:   time.Second * 5,
	}
}

func (h *videoService) GetVideosURL() string {
	return h.videosURL
}

func (h *videoService) UploadVideo(w http.ResponseWriter, r *http.Request) {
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

	videoService, err := grpcclients.NewGRPCVideoService(h.videosURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCVideoService").Write(w)
		return
	}
	defer videoService.Close()
	log.Printf("gRPC client for video-service listening on: %s", h.videosURL)

	var req domain.NewVideoRequest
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

	pbVideosReq := req.ToProto()
	pbRes, err := videoService.Client.CreateVideo(ctx, pbVideosReq)
	if err != nil {
		errors.New(errors.API, err, "videoService.Client", "failed to create video").Write(w)
		return
	}
	mediaRes := &domain.NewVideoResponse{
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

func (h *videoService) UpdateVideo(w http.ResponseWriter, r *http.Request) {
}

func (h *videoService) DeleteVideo(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	videoService, err := grpcclients.NewGRPCVideoService(h.videosURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCVideoService").Write(w)
		return
	}
	defer videoService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.videosURL)

	req := domain.DeleteVideoRequest{
		ID: r.PathValue("video_id"),
	}
	log.Printf("Deleting video with id: %s", req.ID)

	pbReq := req.ToProto()
	pbRes, err := videoService.Client.DeleteVideo(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "videoService.Client.DeleteVideo", "failed to delete video").Write(w)
		return
	}

	res := contracts.APIResponse{Data: pbRes.GetFilename()}
	if err := jsn.WriteJSON(w, &res); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *videoService) FetchVideos(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	videoService, err := grpcclients.NewGRPCVideoService(h.videosURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCVideoService").Write(w)
		return
	}
	defer videoService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.videosURL)

	pbRes, err := videoService.Client.FetchAllVideos(ctx, nil)
	if err != nil {
		errors.New(errors.API, err, "videoService.Client").Write(w)
		return
	}

	pbVideos := pbRes.GetVideos()

	videos := []*domain.VideoModel{}
	for i := range pbVideos {
		protoVideo := domain.NewProtoVideo(pbVideos[i].VideoDetails)
		details := domain.ParseDetails[domain.ProtoVideo](protoVideo)
		video := domain.VideoModel{
			ID:          pbVideos[i].GetId(),
			OwnerID:     pbVideos[i].GetOwnerId(),
			Title:       pbVideos[i].GetTitle(),
			Description: pbVideos[i].GetDescription(),
			Previews:    []*domain.Details{},
			Details:     details,
		}
		for _, thumbnail := range pbVideos[i].Previews {
			protoThumbDetail := domain.NewProtoVideo(thumbnail)
			thumbDetail := domain.ParseDetails[domain.ProtoVideo](protoThumbDetail)
			video.Previews = append(video.Previews, thumbDetail)
		}

		log.Printf("Video: %s", video.Title)
		videos = append(videos, &video)
	}

	apiRes := contracts.APIResponse{
		Data: videos,
	}

	for j, vid := range videos {
		log.Printf("Video #%d\n  Name: %s", j, vid.Title)
		for i, pre := range vid.Previews {
			log.Printf("    Preview #%d\n      Filename: %s", i, pre.Filename)
		}
	}

	if err := jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *videoService) FetchVideosByOwnerID(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	videoService, err := grpcclients.NewGRPCVideoService(h.videosURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCVideoService").Write(w)
		return
	}
	defer videoService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.videosURL)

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

	videosReq := domain.OwnerIDVideosRequest{
		OwnerID: ownerID,
	}
	pbVideosReq := videosReq.ToProto()

	pbRes, err := videoService.Client.FetchManyByOwnerID(ctx, pbVideosReq)
	if err != nil {
		errors.New(errors.API, err, "videoService.Client").Write(w)
		return
	}

	pbVideos := pbRes.GetVideos()

	videos := []*domain.VideoModel{}
	for i := range pbVideos {
		protoVideo := domain.NewProtoVideo(pbVideos[i].VideoDetails)
		details := domain.ParseDetails[domain.ProtoVideo](protoVideo)
		video := domain.VideoModel{
			ID:          pbVideos[i].GetId(),
			OwnerID:     pbVideos[i].GetOwnerId(),
			Title:       pbVideos[i].GetTitle(),
			Description: pbVideos[i].GetDescription(),
			Previews:    []*domain.Details{},
			Details:     details,
		}
		for _, thumbnail := range pbVideos[i].Previews {
			protoThumbDetail := domain.NewProtoVideo(thumbnail)
			thumbDetail := domain.ParseDetails[domain.ProtoVideo](protoThumbDetail)
			video.Previews = append(video.Previews, thumbDetail)
		}

		log.Printf("Video: %s", video.Title)
		videos = append(videos, &video)
	}

	apiRes := contracts.APIResponse{
		Data: videos,
	}

	for j, vid := range videos {
		log.Printf("Video #%d\n  Name: %s", j, vid.Title)
		for i, pre := range vid.Previews {
			log.Printf("    Preview #%d\n      Filename: %s", i, pre.Filename)
		}
	}

	log.Printf("Length of videos: %d", len(videos))
	if err = jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}

func (h *videoService) FetchVideoByID(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()
	videoService, err := grpcclients.NewGRPCVideoService(h.videosURL)
	if err != nil {
		errors.New(errors.Internal, err, "grpcclient.NewGRPCVideoService").Write(w)
		return
	}
	defer videoService.Close()
	log.Printf("gRPC client for media-service listening on: %s", h.videosURL)

	var req domain.FetchVideoRequest
	req.ID = r.PathValue("video_id")
	pbReq := req.ToProto()

	pbRes, err := videoService.Client.FetchVideoByID(ctx, pbReq)
	if err != nil {
		errors.New(errors.API, err, "videoService.Client").Write(w)
		return
	}

	pbVideo := pbRes.GetVideo()

	protoVideo := domain.NewProtoVideo(pbVideo.VideoDetails)
	details := domain.ParseDetails[domain.ProtoVideo](protoVideo)
	video := domain.VideoModel{
		ID:          pbVideo.GetId(),
		OwnerID:     pbVideo.GetOwnerId(),
		Title:       pbVideo.GetTitle(),
		Description: pbVideo.GetDescription(),
		Previews:    []*domain.Details{},
		Details:     details,
	}
	for _, thumbnail := range pbVideo.Previews {
		protoThumbDetail := domain.NewProtoVideo(thumbnail)
		thumbDetail := domain.ParseDetails[domain.ProtoVideo](protoThumbDetail)
		video.Previews = append(video.Previews, thumbDetail)
	}
	log.Printf("Video: %s", video.Title)

	apiRes := contracts.APIResponse{
		Data: &video,
	}

	if err := jsn.WriteJSON(w, &apiRes); err != nil {
		errors.New(errors.API, err, "writeJSON").Write(w)
		return
	}
}
