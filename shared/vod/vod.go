// Package vod
package vod

import (
	"fmt"
	"strings"
)

type VideoFormat int

const (
	MP4 VideoFormat = iota
	MOV
	AVI
	WebM
	OGG
	MPEG
	TS
)

type VideoContentType string

const (
	MP4Content  VideoContentType = "mp4"
	MOVContent  VideoContentType = "quicktime"
	WEBMContent VideoContentType = "webm"
	TSContent   VideoContentType = "mp2t"
	OGGContent  VideoContentType = "ogg"
	MPEGContent VideoContentType = "mpeg"
	AVIContent  VideoContentType = "x-msvideo"
)

func (c *VideoContentType) String() string {
	return string(*c)
}

var formatMap = map[VideoFormat]string{
	MP4:  "mp4",
	MOV:  "mov",
	OGG:  "ogv",
	AVI:  "avi",
	WebM: "webm",
	TS:   "ts",
	MPEG: "mpeg",
}

var videoExts = map[string]VideoFormat{
	"mp4":  MP4,
	"mov":  MOV,
	"avi":  AVI,
	"webm": WebM,
	"ogv":  OGG,
	"ts":   TS,
	"mpeg": MPEG,
}

func (v *VideoFormat) String() string {
	return formatMap[*v]
}

func FormatFromFilename(filename string) (*VideoFormat, error) {
	parts := strings.Split(filename, ".")
	partsLen := len(parts)
	ext := parts[partsLen-1]
	format, exists := videoExts[ext]
	if !exists {
		return nil, fmt.Errorf("video format does not exist for file extension: %s", ext)
	}
	return &format, nil
}
