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
	MKV
	AVI
	WebM
	WMV
)

var formatMap = map[VideoFormat]string{
	MP4:  "mp4",
	MOV:  "mov",
	AVI:  "avi",
	WMV:  "wmv",
	WebM: "webm",
	MKV:  "mkv",
}

var videoExts = map[string]VideoFormat{
	"mp4":  MP4,
	"mov":  MOV,
	"avi":  AVI,
	"wmv":  WMV,
	"webm": WebM,
	"mkv":  MKV,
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
