package grpcclients

import (
	"log"

	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	grpcServer "google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/status"
)

type GRPCUserService struct {
	Client pbu.UserServiceClient
	conn   *grpcServer.ClientConn
}

func NewGRPCUserService(url string) (*GRPCUserService, error) {
	conn, err := grpcServer.NewClient(url, grpcServer.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create grpc client: %v", err)
	}

	client := pbu.NewUserServiceClient(conn)
	return &GRPCUserService{
		Client: client,
		conn:   conn,
	}, nil
}

func (c *GRPCUserService) Close() {
	if c.conn != nil {
		if err := c.conn.Close(); err != nil {
			log.Printf("failed to close grpc connection: %v", err)
			return
		}
	}
}
