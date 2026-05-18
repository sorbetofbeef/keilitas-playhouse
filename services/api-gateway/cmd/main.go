package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/infra/ws"
	"github.com/sorbetofbeef/keilitas-playhouse/services/api-gateway/internal/service"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/env"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/messaging"
)

var (
	httpAddr string = ":8081"
	amqpAddr        = env.GetString("RABBITMQ_URI", "amqp://guest:guest@rabbitmq:5672/")
)

func main() {
	mq, err := messaging.NewRabbitMQ(amqpAddr)
	if err != nil {
		log.Fatalf("Failed to initialize rabbit mq: %v", err)
	}
	defer func() {
		if err := mq.Close(); err != nil {
			log.Fatalf("Failed to close rabbit mq: %v", err)
		}
	}()
	wsHandlers := ws.NewWebSocketConnMgr()
	httpHandlers := service.NewHTTPHandler()
	router := setupRouter(httpHandlers, wsHandlers, mq)
	log.Println("Starting API Gateway...")
	server := http.Server{
		Addr:    httpAddr,
		Handler: router,
	}

	serverErrors := make(chan error, 1)

	go func() {
		log.Printf("Server listening on %s", httpAddr)
		serverErrors <- server.ListenAndServe()
	}()

	shutdown := make(chan os.Signal, 1)
	signal.Notify(shutdown, os.Interrupt, syscall.SIGTERM)

	select {
	case err := <-serverErrors:
		log.Printf("Error starting the server: %v", err)
	case sig := <-shutdown:
		log.Printf("Server shutting down from signal: %v", sig)
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := server.Shutdown(ctx); err != nil {
			log.Printf("Could not execute a graceful shutdown: %v", err)
			if err := server.Close(); err != nil {
				log.Printf("Error closing server after graceful shutdown failure: %v", err)
			}
		}
	}
}
