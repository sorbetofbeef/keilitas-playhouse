package domain

import (
	"context"
	"log"
	"os"
	"strings"
	"time"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/constants"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type RootDir struct {
	Root   string
	Cloud  string
	Src    string
	userID string
	Paths  map[constants.Path]string
}

type TmpVideo struct {
	Object     *cloud.StorageObject
	IsPortrait bool
	Alt        string
	Filename   string
	SrcPath    string
	Path       string
	Duration   time.Duration
}

func (t *TmpVideo) CleanUp(ctx context.Context) {
	if t.Object != nil {
		if err := t.Object.Delete(ctx); err != nil {
			log.Printf("t.Object.Delete: %v", err)
			return
		}
	}

	if err := os.RemoveAll(t.SrcPath); err != nil {
		log.Printf("os.RemoveAll: %v", err)
		return
	}

	if err := os.RemoveAll(t.Path); err != nil {
		log.Printf("os.RemoveAll: %v", err)
		return
	}
}

func NewRootDir(userID string) *RootDir {
	rootPathSl := []string{"public", "tmp", userID, "videos"}
	cloudPathSl := []string{"public", "users", userID, "content", "videos"}
	rootPath := strings.Join(rootPathSl, constants.SEP)
	cloudPath := strings.Join(cloudPathSl, constants.SEP)
	if err := os.MkdirAll(rootPath, constants.DIR); err != nil {
		log.Printf("os.MkdirAll(root): %v", err)
		return nil
	}
	if err := os.MkdirAll(cloudPath, constants.DIR); err != nil {
		log.Printf("os.MkdirAll(root): %v", err)
		return nil
	}
	src := append(rootPathSl, "raw")

	srcPath := strings.Join(src, constants.SEP)
	log.Printf("srcPath: %s", srcPath)
	log.Printf("dstPath: %s", cloudPath)

	rootDir := RootDir{
		Root:   rootPath,
		Cloud:  cloudPath,
		Src:    srcPath,
		userID: userID,
		Paths:  map[constants.Path]string{constants.DST: cloudPath, constants.SRC: srcPath},
	}

	if err := os.MkdirAll(srcPath, constants.DIR); err != nil {
		log.Printf("root.MkdirAll(src): %v", err)
		return nil
	}

	return &rootDir
}

func (p *RootDir) Close() {
	if err := os.RemoveAll(p.Paths[constants.DST]); err != nil {
		_ = errors.New(errors.System, err, "p.Root.RemoveAll")
	}
	if err := os.RemoveAll(p.Paths[constants.SRC]); err != nil {
		_ = errors.New(errors.System, err, "p.Root.RemoveAll")
	}
}

func (p *RootDir) Create(filename string, pathName constants.Path) (*os.File, error) {
	parts := []string{p.Paths[pathName], filename}
	path := strings.Join(parts, constants.SEP)

	return os.Create(path)
}
