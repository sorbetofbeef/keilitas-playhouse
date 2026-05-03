package grpcclients

import (
	"log"

	pba "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/auth"
	grpcServer "google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/status"
)

type GRPCAuthService struct {
	Client pba.AuthServiceClient
	conn   *grpcServer.ClientConn
}

func NewGRPCAuthService(url string) (*GRPCAuthService, error) {
	conn, err := grpcServer.NewClient(url, grpcServer.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create grpc client: %v", err)
	}

	client := pba.NewAuthServiceClient(conn)
	return &GRPCAuthService{
		Client: client,
		conn:   conn,
	}, nil
}

func (c *GRPCAuthService) Close() {
	if c.conn != nil {
		if err := c.conn.Close(); err != nil {
			log.Printf("failed to close grpc connection: %v", err)
			return
		}
	}
}
