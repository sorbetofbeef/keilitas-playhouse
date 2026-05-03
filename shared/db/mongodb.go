package db

import (
	"context"
	"fmt"
	"reflect"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
	"go.mongodb.org/mongo-driver/v2/mongo/readpref"
)

type DB int

const (
	ImagesCollection       = "media"
	ImageConfigCollection  = "image_processor"
	AvatarConfigCollection = "avatar_processor"
	UsersCollection        = "users"
	AuthCollection         = "auth"
	MONOGODB_URI           = "mongodb+srv://me:p443ck1s2dg1@keilitasplayhouse.y24s4rb.mongodb.net/?appName=keilitasPlayhouse"
)

const (
	UserDB DB = iota
	ImageDB
	AuthDB
	ImageProcessorDB
)

var dbMap = map[DB]string{UserDB: "keilitasPlayhouse", ImageDB: "media", AuthDB: "auth", ImageProcessorDB: "image_processor"}

type MongoConfig struct {
	URI      string
	Database string
	Timeout  time.Duration
}

func (d *DB) String() string {
	db, ok := dbMap[*d]
	if !ok {
		return ""
	}
	return db
}

func GetDefaultConfig(db DB) *MongoConfig {
	return &MongoConfig{
		URI:      MONOGODB_URI,
		Database: db.String(),
		Timeout:  20 * time.Second,
	}
}

func NewMongoClient(ctx context.Context, config *MongoConfig) (*mongo.Client, error) {
	if config.URI == "" {
		return nil, errors.New(errors.Request, nil, "config.URI", "missing Mongo DB connection string")
	}

	if config.Database == "" {
		return nil, errors.New(errors.Request, nil, "config.URI", "missing Mongo DB database name")
	}

	ctx, cancel := context.WithTimeout(ctx, config.Timeout)
	defer cancel()

	// Use the SetServerAPIOptions() method to set the version of the Stable API on the client
	serverAPI := options.ServerAPI(options.ServerAPIVersion1)
	opts := options.Client().ApplyURI(config.URI).SetServerAPIOptions(serverAPI)

	// Create a new client and connect to the server
	client, err := mongo.Connect(opts)
	if err != nil {
		return nil, errors.New(errors.API, err, "mongo.Connect")
	}

	// Send a ping to confirm a successful connection
	if err := client.Ping(ctx, readpref.Primary()); err != nil {
		return nil, errors.New(errors.API, err, "client.Ping")
	}
	fmt.Println("Connected to MongoDB")
	return client, nil
}

func GetDatabase(client *mongo.Client, config *MongoConfig) *mongo.Database {
	return client.Database(config.Database)
}

// isZeroType checks if the value from the struct is the zero value of its type
func IsZeroType(value reflect.Value) bool {
	zero := reflect.Zero(value.Type()).Interface()

	switch value.Kind() {
	case reflect.Slice, reflect.Array, reflect.Chan, reflect.Map:
		return value.Len() == 0
	default:
		return reflect.DeepEqual(zero, value.Interface())
	}
}
