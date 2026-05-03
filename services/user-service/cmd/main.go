package main

import (
	"context"
	"log"
	"net"
	"os"
	"os/signal"
	"syscall"

	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/infra/events"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/infra/grpc"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/infra/repo"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/service"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"

	grpcServer "google.golang.org/grpc"
)

var GRPCAddr = ":9093"

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		sigCh := make(chan os.Signal, 1)
		signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)
		<-sigCh
		cancel()
	}()

	mongoClient, err := db.NewMongoClient(ctx, db.GetDefaultConfig(db.UserDB))
	if err != nil {
		log.Printf("Failed to create mongo client: %v", err)
		return
	}
	defer func() {
		if err := mongoClient.Disconnect(ctx); err != nil {
			log.Fatalf("failed to disconnect mongo client: %v", err)
		}
	}()

	mongoDB := db.GetDatabase(mongoClient, db.GetDefaultConfig(db.UserDB))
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
			return
		}
	}()

	cloudClient, err := cloud.NewCloudStorageClient(ctx)
	if err != nil {
		log.Fatalf("failed to create cloud client: %v", err)
		return
	}

	defer cloudClient.Close()

	publisher := events.NewAuthCmdPublisher(rabbitmq)

	log.Println("Starting RabbitMQ connection")
	svc := service.NewService(cloudClient, repo)

	log.Printf("\nOpening gRPC server on port: %s\n", GRPCAddr)
	lis, err := net.Listen("tcp", GRPCAddr)
	if err != nil {
		log.Printf("Failed to open port %s: %v", GRPCAddr, err)
		return
	}

	log.Printf("\nStarting gRPC user service on %s\n", lis.Addr().String())
	grpcServer := grpcServer.NewServer()
	grpc.NewgRPCHandler(grpcServer, publisher, svc)

	go func() {
		if err := grpcServer.Serve(lis); err != nil {
			log.Printf("failed to serve grpc messages: %v", err)
			cancel()
		}
	}()

	// Auth Consumer
	authConsumer := events.NewAuthConsumer(rabbitmq, svc)
	go func() {
		if err := authConsumer.Listen(ctx); err != nil {
			log.Fatalf("failed to connect to the trip consumer: %v", err)
			cancel()
		}
	}()
	// Processor Consumer
	avatarConsumer := events.NewAvatarConsumer(rabbitmq, svc)
	go func() {
		if err := avatarConsumer.Listen(ctx); err != nil {
			log.Fatalf("failed to connect to the trip consumer: %v", err)
			cancel()
		}
	}()

	<-ctx.Done()
	log.Printf("\nShutting down gRPC user service on %s\n", lis.Addr().String())
	grpcServer.GracefulStop()
}
