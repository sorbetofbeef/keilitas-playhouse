package main

import (
	"context"
	"log"
	"os"
	"os/signal"
	"syscall"

	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/infra/events"
	"github.com/sorbetofbeef/keilitas-playhouse/services/image-processor/internal/service"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/db"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

const (
	GRPCAddr = ":9096"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	go func() {
		sigCh := make(chan os.Signal, 1)
		signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)
		<-sigCh
		cancel()
	}()

	mongoClient, err := db.NewMongoClient(ctx, db.GetDefaultConfig(db.ImageProcessorDB))
	if err != nil {
		log.Printf("Failed to create mongo client: %v", err)
		return
	}
	defer func() {
		if err := mongoClient.Disconnect(ctx); err != nil {
			log.Fatalf("failed to disconnect mongo client: %v", err)
		}
	}()

	cloudClient, err := cloud.NewCloudStorageClient(ctx)
	if err != nil {
		log.Fatal(err)
	}
	defer cloudClient.Close()
	svc := service.NewService(cloudClient)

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

	log.Println("Starting RabbitMQ connection")
	// Processor consumer
	processorConsumer := events.NewImageProcessorConsumer(rabbitmq, svc)
	go func() {
		if err := processorConsumer.Listen(ctx); err != nil {
			log.Fatalf("processor consumer failed to connect: %v", err)
		}
	}()
	creationConsumer := events.NewImageCreationConsumer(rabbitmq, svc)
	go func() {
		if err := creationConsumer.Listen(ctx); err != nil {
			log.Fatalf("processor consumer failed to connect: %v", err)
		}
	}()

	<-ctx.Done()
	log.Printf("\nShutting down image processing service\n")
}
