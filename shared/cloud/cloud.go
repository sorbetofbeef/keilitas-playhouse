// Package cloud
package cloud

import (
	"context"
	errs "errors"
	"fmt"
	"image"
	"io"
	"log"
	"os"
	"path/filepath"
	"strings"
	"time"

	_ "image/jpeg"
	_ "image/png"

	"cloud.google.com/go/storage"
	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type (
	StorageBucket int
	MediaType     int
)

const (
	IMAGE MediaType = iota
	VIDEO
	AVATAR
)

var stringToMediaTypeMap = map[string]MediaType{
	"image":  IMAGE,
	"video":  VIDEO,
	"avatar": AVATAR,
}

var mediaTypePathMap = map[MediaType]string{
	IMAGE:  "images",
	VIDEO:  "videos",
	AVATAR: "avatars",
}

var mediaTypeMap = map[MediaType]string{
	IMAGE:  "image",
	AVATAR: "image",
	VIDEO:  "video",
}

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

func (c *Cloud) UploadVideo(ctx context.Context, videoPath string) error {
	log.Printf("Path: %s", videoPath)
	err := filepath.Walk(videoPath, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		// Skip directories themselves; we only upload files
		if info.IsDir() {
			return nil
		}

		// Create a GCS object path (relative to the directory root)
		relPath, _ := filepath.Rel(videoPath, path)
		objectPath := filepath.Join(videoPath, relPath)
		// Ensure path separators are forward slashes for GCS
		objectName := strings.ReplaceAll(objectPath, string(os.PathSeparator), "/")

		// Open the local file
		f, err := os.Open(path)
		if err != nil {
			return fmt.Errorf("os.Open: %v", err)
		}
		defer func() {
			if closeErr := f.Close(); closeErr != nil {
				err = errs.Join(err, closeErr)
			}
		}()

		// Create a writer for the GCS object
		sw := c.Bucket.Object(objectName).NewWriter(ctx)
		if _, err = io.Copy(sw, f); err != nil {
			return fmt.Errorf("io.Copy: %v", err)
		}
		if err := sw.Close(); err != nil {
			return fmt.Errorf("Writer.Close: %v", err)
		}

		fmt.Printf("Uploaded %s to gs://%s/%s\n", path, c.Bucket.BucketName(), objectName)
		return nil
	})

	return err
}

func (c *Cloud) SignMediaUploadURL(ctx context.Context, userID, filename, mimeType string, mediaType MediaType) string {
	cType := strings.ToLower(mimeType)
	cType = strings.Trim(cType, " ")
	log.Printf("Content-Type: %s/%s\n", mediaTypeMap[mediaType], cType)

	opts := storage.SignedURLOptions{
		Method: "PUT",
		Scheme: storage.SigningSchemeV4,
		Headers: []string{
			fmt.Sprintf("Content-Type:%s/%s\n", mediaTypeMap[mediaType], cType),
		},
		Expires: time.Now().Add(3 * time.Minute),
	}

	object := strings.Join([]string{c.TmpPath, userID, mediaTypePathMap[mediaType], filename}, "/")

	url, err := c.Bucket.SignedURL(object, &opts)
	if err != nil {
		_ = errors.New(errors.Cloud, err, "c.Bucket.SignedURL")
		return ""
	}
	log.Printf("signed URL: %s", url)
	return url
}

func (c *Cloud) NewObjectName(userID string, mediaType MediaType, filename string) string {
	return strings.Join([]string{c.TmpPath, userID, mediaTypePathMap[mediaType], filename}, "/")
}

func (c *Cloud) DownloadTmpMedia(ctx context.Context, userID, filename string, mediaType MediaType) (*TmpImage, error) {
	dir := fmt.Sprintf("./%s/%s", c.TmpPath, userID)
	path := fmt.Sprintf("%s/%s", dir, filename)
	object := c.NewObjectName(userID, mediaType, filename)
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

	tmpMedia := TmpImage{
		Dir:      dir,
		Object:   so,
		Filename: filename,
		Path:     path,
	}

	if err := file.Close(); err != nil {
		return nil, errors.New(errors.Internal, err, "file.Close")
	}

	return &tmpMedia, nil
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

type StorageObject struct {
	*storage.ObjectHandle
}

func (c *Cloud) DownloadTmpVideoObject(userID, filename string) *StorageObject {
	object := c.NewObjectName(userID, VIDEO, filename)
	so := c.Bucket.Object(object)
	return &StorageObject{
		so,
	}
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
