package fsys

import (
	"context"
	"io"
	"log"
	"os"
	"strings"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/constants"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/probe"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

type filesys struct {
	root  *domain.RootDir
	probe probe.Prober
}

type FS interface {
	GetPath(name constants.Path) string
	CopyRawVideo(ctx context.Context, so *cloud.StorageObject, opts *domain.VideoOpts) (*domain.TmpVideo, error)
	Close()
}

func NewFileSys(userID string, probe probe.Prober) *filesys {
	return &filesys{
		root:  domain.NewRootDir(userID),
		probe: probe,
	}
}

func (f *filesys) Close() {
	f.root.Close()
}

func (f *filesys) GetPath(name constants.Path) string {
	return f.root.Paths[name]
}

func (f *filesys) CopyRawVideo(ctx context.Context, so *cloud.StorageObject, opts *domain.VideoOpts) (*domain.TmpVideo, error) {
	file, err := f.root.Create(opts.Filename, constants.SRC)
	if err != nil {
		return nil, errors.New(errors.Internal, err, "os.Create")
	}
	defer func() {
		if err := file.Close(); err != nil {
			log.Printf("ERROR: file.Close: %v", err)
		}
	}()

	parts := []string{f.root.Src, opts.Filename}
	srcPath := strings.Join(parts, constants.SEP)

	ro, err := so.NewReader(ctx)
	if err != nil {
		return nil, errors.New(errors.System, err, "so.NewReader")
	}
	defer func() {
		if err := ro.Close(); err != nil {
			log.Printf("ERROR: ro.Close: %v", err)
		}
	}()

	b, err := io.Copy(file, ro)
	if err != nil {
		return nil, errors.New(errors.Internal, err, "io.Copy")
	}
	log.Printf("Bytes written: %d", b)

	outputParts := strings.Split(opts.Filename, ".")
	dirParts := outputParts[:len(outputParts)-1]
	outputDirName := strings.Join(dirParts, ".")

	fullPath := strings.Join([]string{f.root.Cloud, outputDirName}, constants.SEP)
	info, err := os.Stat(srcPath)
	if err != nil {
		return nil, err
	}

	if err := os.MkdirAll(fullPath, constants.DIR); err != nil {
		return nil, err
	}

	outputInfo, err := os.Stat(fullPath)
	if err != nil {
		return nil, err
	}

	log.Printf("OutputInfo: %s", outputInfo.Name())
	log.Printf("FileInfo: %s", info.Name())
	duration, err := f.probe.GetDuration(srcPath)
	if err != nil {
		return nil, errors.New(errors.Transcoding, err, "p.Probe.GetDuration")
	}
	log.Printf("tmpVideo.Path: %s", fullPath)
	log.Printf("tmpVideo.Duration: %s", duration)

	tmpMedia := domain.TmpVideo{
		Object:     so,
		Filename:   opts.Filename,
		IsPortrait: opts.IsPortrait,
		Alt:        opts.Alt,
		Duration:   duration,
		Path:       fullPath,
		SrcPath:    srcPath,
	}

	return &tmpMedia, nil
}
