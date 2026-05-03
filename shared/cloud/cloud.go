// Package cloud
package cloud

import (
	"context"
	"fmt"
	"image"
	"io"
	"log"
	"os"
	"strings"
	"time"

	_ "image/jpeg"
	_ "image/png"

	"cloud.google.com/go/storage"
	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type StorageBucket int

const (
	IMAGES StorageBucket = iota
	VIDEOS
	AVATARS
)

var Buckets = map[StorageBucket]string{
	IMAGES:  "keilitas_playhouse",
	VIDEOS:  "keilitas_playhouse",
	AVATARS: "keilitas_playhouse",
}

type Cloud struct {
	Client  *storage.Client
	Bucket  *storage.BucketHandle
	TmpPath string
}

type TmpImage struct {
	Dir      string                `json:"dir"`
	Filename string                `json:"filename"`
	Path     string                `json:"path"`
	Object   *storage.ObjectHandle `json:"object"`
}

func NewCloudStorageClient(ctx context.Context) (*Cloud, error) {
	client, err := storage.NewClient(ctx, storage.WithJSONReads())
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "storage.NewClient")
	}

	bucket := client.Bucket(Buckets[IMAGES])

	return &Cloud{
		Client:  client,
		Bucket:  bucket,
		TmpPath: "public/tmp",
	}, nil
}

func (c *Cloud) Close() {
	if err := c.Client.Close(); err != nil {
		log.Fatalf("failed to close cloud storage client: %v", err)
		return
	}
}

func (c *Cloud) UploadImage(ctx context.Context, path string, image *image.NRGBA) error {
	so := c.Bucket.Object(path)
	wo := so.NewWriter(ctx)

	format, err := imaging.FormatFromFilename(path)
	if err != nil {
		return errors.New(errors.Internal, err, "imaging.FormatFromFile")
	}
	if err := imaging.Encode(wo, image, format); err != nil {
		return errors.New(errors.Encoding, err, "imaging.Encode")
	}

	return wo.Close()
}

func (c *Cloud) SignImageUploadURL(ctx context.Context, userID, filename, contentType, mimeType string) string {
	cType := strings.ToLower(mimeType)
	cType = strings.Trim(cType, " ")
	log.Printf("Content-Type: %s", cType)

	opts := storage.SignedURLOptions{
		Method: "PUT",
		Scheme: storage.SigningSchemeV4,
		Headers: []string{
			fmt.Sprintf("Content-Type:image/%s", cType),
		},
		Expires: time.Now().Add(3 * time.Minute),
	}

	object := strings.Join([]string{c.TmpPath, userID, contentType, filename}, "/")

	url, err := c.Bucket.SignedURL(object, &opts)
	if err != nil {
		_ = errors.New(errors.Cloud, err, "c.Bucket.SignedURL")
		return ""
	}
	log.Printf("signed URL: %s", url)
	return url
}

func (c *Cloud) DownloadTmpImage(ctx context.Context, userID, contentType, filename string) (*TmpImage, error) {
	dir := fmt.Sprintf("./%s/%s", c.TmpPath, userID)
	path := fmt.Sprintf("%s/%s", dir, filename)
	object := strings.Join([]string{c.TmpPath, userID, contentType, filename}, "/")
	log.Printf("Tmp Dir: %s", dir)
	log.Printf("Tmp File Path: %s", path)
	log.Printf("Tmp Cloud Object: %s", object)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, errors.New(errors.Internal, err, "os.MkdirAll")
	}
	so := c.Bucket.Object(object)
	ro, err := so.NewReader(ctx)
	if err != nil {
		return nil, errors.New(errors.Cloud, err, "so.NewReader")
	}
	defer func() {
		if err := ro.Close(); err != nil {
			log.Printf("failed to close reader: %v", err)
		}
	}()
	file, err := os.Create(path)
	if err != nil {
		return nil, errors.New(errors.Internal, err, "os.Create")
	}
	b, err := io.Copy(file, ro)
	if err != nil {
		return nil, errors.New(errors.Internal, err, "io.Copy")
	}
	log.Printf("Bytes written: %d", b)

	tmpImage := TmpImage{
		Dir:      dir,
		Object:   so,
		Filename: filename,
		Path:     path,
	}

	if err := file.Close(); err != nil {
		return nil, errors.New(errors.Internal, err, "file.Close")
	}

	return &tmpImage, nil
}

func (c *Cloud) UpdateTmpImageAttrs(ctx context.Context, object string, attrs storage.ObjectAttrsToUpdate) (*storage.ObjectAttrs, error) {
	return c.Bucket.Object(object).Update(ctx, attrs)
}

func (c *Cloud) CreateFolder(ctx context.Context, path string) error {
	// Ensure the folder name ends with a slash to simulate a directory
	if path[len(path)-1] != '/' {
		path += "/"
	}

	so := c.Bucket.Object(path)
	writer := so.NewWriter(ctx)

	// Set the Content-Type to inode/directory
	writer.ContentType = "inode/directory"

	// Write no content (zero-byte object)
	if _, err := writer.Write(nil); err != nil {
		return errors.New(errors.Cloud, err, "writer.Write")
	}

	// It is critical to check the error on Close
	if err := writer.Close(); err != nil {
		return errors.New(errors.Cloud, err, "writer.Close")
	}

	log.Printf("Successfully created simulated folder: %s", path)
	return nil
}

func (t *TmpImage) CleanUp(ctx context.Context) error {
	if err := os.RemoveAll(t.Dir); err != nil {
		return errors.New(errors.Internal, err, "os.RemoveAll")
	}

	if err := t.Object.Delete(ctx); err != nil {
		return errors.New(errors.Cloud, err, "t.Object.Delete")
	}

	return nil
}

func (c *Cloud) DeleteCloudUser(ctx context.Context, ownerID string) error {
	log.Printf("Deleting user with ID: %s", ownerID)
	uo := c.Bucket.Object(fmt.Sprintf("public/users/%s", ownerID))
	if err := uo.Delete(ctx); err != nil {
		return errors.New(errors.Cloud, err, "uo.Delete")
	}

	to := c.Bucket.Object(fmt.Sprintf("public/tmp/%s", ownerID))
	if err := to.Delete(ctx); err != nil {
		return errors.New(errors.Cloud, err, "to.Delete")
	}
	return nil
}
