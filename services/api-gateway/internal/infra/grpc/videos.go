package grpcclients

import (
	"log"

	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/videos"
	grpcServer "google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/status"
)

type GRPCVideoService struct {
	Client pbi.VideoServiceClient
	conn   *grpcServer.ClientConn
}

func NewGRPCVideoService(url string) (*GRPCVideoService, error) {
	conn, err := grpcServer.NewClient(url, grpcServer.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create grpc client: %v", err)
	}

	client := pbi.NewVideoServiceClient(conn)
	return &GRPCVideoService{
		Client: client,
		conn:   conn,
	}, nil
}

func (c *GRPCVideoService) Close() {
	if c.conn != nil {
		if err := c.conn.Close(); err != nil {
			log.Printf("failed to close grpc connection: %v", err)
			return
		}
	}
}
