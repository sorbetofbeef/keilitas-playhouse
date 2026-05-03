package main

import (
	"flag"
	"fmt"
	"log"
	"os"
	"strconv"
	"strings"

	"github.com/disintegration/imaging"
)

type ImageConfig struct {
	Path string
	Dx   [2]int
}

type Asset struct {
	Src      string
	Format   imaging.Format
	File     *os.File
	FileName string
	Config   map[string]*ImageConfig
}

func NewAsset(dest, src string, sizes sizes) (*Asset, error) {
	log.Printf("Opening file at: %s", src)
	file, err := os.Open(src)
	if err != nil {
		return nil, fmt.Errorf("os.Open: %w", err)
	}

	format, err := imaging.FormatFromFilename(src)
	if err != nil {
		return nil, fmt.Errorf("imaging.FormatFromFilename: %w", err)
	}

	var destFile string
	var destPath string

	config := make(map[string]*ImageConfig, len(sizes))
	destparts := strings.Split(dest, "/")
	filenameParts := strings.Split(destparts[len(destparts)-1], ".")
	if len(filenameParts) == 2 {
		p := destparts[:len(destparts)-1]
		destPath = strings.Join(p, "/")
		destFile = destparts[len(destparts)-1]
		log.Printf("len(filenameParts) == 2:\nPath: %s\nFilename: %s", destPath, destFile)
	} else {
		p := destparts[:]
		destPath = strings.Join(p, "/")
		srcparts := strings.Split(src, "/")
		destFile = srcparts[len(srcparts)-1]
		log.Printf("len(filenameParts) != 2:\nPath: %s\nFilename: %s", destPath, destFile)
	}

	for k, v := range sizes {
		config[k] = &ImageConfig{
			Path: destPath + "/" + k + "/",
			Dx:   v,
		}
	}

	return &Asset{
		Src:      src,
		Format:   format,
		FileName: destFile,
		File:     file,
		Config:   config,
	}, nil
}

func (a *Asset) Close() error {
	return a.File.Close()
}

func (a *Asset) ResizeImage() error {
	for size, config := range a.Config {
		log.Printf("Decoding file at: %s", a.Src)
		src, err := imaging.Decode(a.File)
		if err != nil {
			return fmt.Errorf("imaging.Decode: %w", err)
		}
		_, err = a.File.Seek(0, 0)
		if err != nil {
			return fmt.Errorf("file.Seek: %w", err)
		}

		if err := os.MkdirAll(config.Path, 0o755); err != nil {
			return fmt.Errorf("os.MkdirAll: %w", err)
		}

		log.Printf("Resizing image...\nSize: %s\nWidth: %d, Height: %d", size, config.Dx[0], config.Dx[1])
		resizedImage := imaging.Fill(src, config.Dx[0], config.Dx[1], imaging.Top, imaging.Lanczos)

		log.Printf("Saving image to: %s", config.Path)
		if err := imaging.Save(resizedImage, config.Path+a.FileName); err != nil {
			return fmt.Errorf("imaging.Save: %w", err)
		}
		log.Println("OK")
	}

	log.Println("Success!")
	return nil
}

type sizes map[string][2]int

func (s *sizes) String() string {
	return fmt.Sprint(*s)
}

func (s *sizes) Set(value string) error {
	if len(*s) > 0 {
		return fmt.Errorf("size flag already set")
	}

	entries := make(map[string][2]int, len(strings.Split(value, " ")))

	for kv := range strings.SplitSeq(value, " ") {
		kv := strings.TrimSpace(kv)
		entry := strings.Split(kv, ":")
		if len(entry) > 2 {
			return fmt.Errorf("malformed entry")
		}
		key := entry[0]
		value := strings.Split(entry[1], ",")
		var err error
		w, err := strconv.Atoi(value[0])
		if err != nil {
			return err
		}
		h, err := strconv.Atoi(value[1])
		if err != nil {
			return err
		}

		entries[key] = [2]int{w, h}

	}
	*s = entries
	return nil
}

func main() {
	var src string
	var dst string
	var sizes sizes = map[string][2]int{"xl": {720, 1280}, "lg": {360, 640}, "sm": {270, 480}, "xs": {180, 320}, "thumbnail": {90, 160}}

	flag.StringVar(&src, "src", "", "source image path")
	flag.StringVar(&dst, "dst", "./", "destination path, defaults to current directory")
	flag.Var(&sizes, "sizes", "map of size to width(portraint)/height(landscape) input should be in the format of xl:720,1280 lg:360,640 md:270,480 etc...")
	flag.Parse()

	asset, err := NewAsset(dst, src, sizes)
	if err != nil {
		log.Fatal(err)
	}

	defer func() {
		if err := asset.Close(); err != nil {
			log.Fatal(err)
		}
	}()

	if err := asset.ResizeImage(); err != nil {
		log.Fatal(err)
	}
}
