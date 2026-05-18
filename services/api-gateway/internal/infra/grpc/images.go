package grpcclients

import (
	"log"

	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
	grpcServer "google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/status"
)

type GRPCImageService struct {
	Client pbi.ImageServiceClient
	conn   *grpcServer.ClientConn
}

func NewGRPCImageService(url string) (*GRPCImageService, error) {
	conn, err := grpcServer.NewClient(url, grpcServer.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create grpc client: %v", err)
	}

	client := pbi.NewImageServiceClient(conn)
	return &GRPCImageService{
		Client: client,
		conn:   conn,
	}, nil
}

func (c *GRPCImageService) Close() {
	if c.conn != nil {
		if err := c.conn.Close(); err != nil {
			log.Printf("failed to close grpc connection: %v", err)
			return
		}
	}
}
