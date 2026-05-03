package main

import (
	"context"
	"log"
	"net"
	"os"
	"os/signal"
	"syscall"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/infra/events"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/infra/grpc"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/infra/repo"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-service/internal/service"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"

	grpcServer "google.golang.org/grpc"
)

var GRPCAddr = ":9095"

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		sigCh := make(chan os.Signal, 1)
		signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)
		<-sigCh
		cancel()
	}()

	mongoClient, err := db.NewMongoClient(ctx, db.GetDefaultConfig(db.ImageDB))
	if err != nil {
		log.Printf("Failed to create mongo client: %v", err)
		return
	}
	defer func() {
		if err := mongoClient.Disconnect(ctx); err != nil {
			log.Fatalf("failed to disconnect mongo client: %v", err)
		}
	}()

	mongoDB := db.GetDatabase(mongoClient, db.GetDefaultConfig(db.ImageDB))
	repo := repo.NewMongoRepo(mongoDB)
	if err != nil {
		log.Printf("Failed to connect to database: %v", err)
		return
	}

	// RabbitMQ connection
	rabbitMqURI := env.GetString("RABBITMQ_URI", "amqp://guest:guest@rabbitmq:5672/")
	rabbitmq, err := messaging.NewRabbitMQ(rabbitMqURI)
	if err != nil {
		log.Fatal(err)
	}
	defer func() {
		if err := rabbitmq.Close(); err != nil {
			log.Printf("error closing rabbitmq: %v", err)
			cancel()
			return
		}
	}()

	cloudClient, err := cloud.NewCloudStorageClient(ctx)
	if err != nil {
		log.Fatalf("Failed to open glcoud storage client connectiong: %v", err)
		return
	}
	defer cloudClient.Close()

	publisher := events.NewImageEventPublisher(rabbitmq)
	svc := service.NewService(cloudClient, repo)

	log.Printf("\nOpening gRPC server on port: %s\n", GRPCAddr)
	lis, err := net.Listen("tcp", GRPCAddr)
	if err != nil {
		log.Printf("Failed to open port %s: %v", GRPCAddr, err)
		return
	}

	log.Printf("\nStarting gRPC image service on %s\n", lis.Addr().String())
	grpcServer := grpcServer.NewServer()
	grpc.NewgRPCHandler(grpcServer, publisher, svc)

	go func() {
		if err := grpcServer.Serve(lis); err != nil {
			log.Printf("failed to serve grpc messages: %v", err)
			cancel()
		}
	}()

	processorConsumer := events.NewImageProcessorConsumer(rabbitmq, svc)
	go func() {
		if err := processorConsumer.Listen(ctx); err != nil {
			log.Fatalf("processor consumer failed to connect: %v", err)
			cancel()
		}
	}()

	<-ctx.Done()
	log.Printf("\nShutting down gRPC image service on %s\n", lis.Addr().String())
	grpcServer.GracefulStop()
}
