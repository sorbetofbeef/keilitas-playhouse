// Package types
package types

import (
	"fmt"
	"strings"
	"time"

	"github.com/disintegration/imaging"
)

type GenFilename string

func GenerateFilename(filename string) GenFilename {
	parts := strings.Split(filename, ".")
	return GenFilename(fmt.Sprintf("%s.%s", time.Now().Format("20060102T030405"), parts[1]))
}

func (f GenFilename) String() string {
	return string(f)
}

func (f GenFilename) Format() string {
	format, err := imaging.FormatFromFilename(f.String())
	if err != nil {
		return ""
	}
	return format.String()
}

func GetDefaultAvatar() GenFilename {
	return GenFilename("default_avatar.jpg")
}

type (
	ImageFormat int
	VideoFormat int
	ContentType int
	UserRole    int
	ImageAnchor int
)

const (
	Center ImageAnchor = iota
	Top
	TopRight
	Right
	BottomRight
	Bottom
	BottomLeft
	Left
	TopLeft
)

const (
	ADMIN UserRole = iota
	MOD
	CREATOR
	USER
	GUEST
)

var (
	RoleMap = map[UserRole]string{
		ADMIN:   "ADMIN",
		MOD:     "MOD",
		CREATOR: "CREATOR",
		USER:    "USER",
		GUEST:   "GUEST",
	}
	RoleStringMap = map[string]UserRole{
		"ADMIN":   ADMIN,
		"MOD":     MOD,
		"CREATOR": CREATOR,
		"USER":    USER,
		"GUEST":   GUEST,
	}
)

func GetRole(role string) *UserRole {
	r := RoleStringMap[role]
	return &r
}

func (r *UserRole) String() string {
	return RoleMap[*r]
}

const (
	MP4 VideoFormat = iota
	MOV
	MKV
	AVI
	WebM
	WMV
)

const (
	JPEG ImageFormat = iota
	PNG
	GIF
	WEBP
	AVIF
	TIFF
	SVG
	BMP
)

var imageExts = map[string]ImageFormat{
	"jpg":  JPEG,
	"jpeg": JPEG,
	"png":  PNG,
	"gif":  GIF,
	"tif":  TIFF,
	"tiff": TIFF,
	"bmp":  BMP,
}

var videoExts = map[string]VideoFormat{
	"mp4":  MP4,
	"mov":  MOV,
	"avi":  AVI,
	"wmv":  WMV,
	"webm": WebM,
	"mkv":  MKV,
}

const (
	AvatarContent ContentType = iota
	AlbumContent
	FavContent
	ImageContent
	VideoContent
)

var (
	ContentTypeMap       = map[string]ContentType{"AVATAR": AvatarContent, "ALBUM": AlbumContent, "FAVORITE": FavContent, "IMAGE": ImageContent, "VIDEO": VideoContent}
	ContentTypeStringMap = map[ContentType]string{AvatarContent: "AVATAR", AlbumContent: "ALBUM", FavContent: "FAVORITE", ImageContent: "IMAGE", VideoContent: "VIDEO"}
)

type MediaType int8

const (
	UndefinedMedia MediaType = iota
	AllMedia
	ImageMedia
	VideoMedia
)

type MediaFormat interface {
	String() string
}

func (v VideoFormat) String() string {
	formats := map[VideoFormat]string{0: "mp4", 1: "mov", 2: "mkv", 3: "avi", 4: "webm", 5: "wmv"}
	return formats[v]
}

func (i ImageFormat) String() string {
	formats := map[ImageFormat]string{0: "jpg", 1: "png", 2: "gif", 3: "webp", 4: "avif", 5: "tiff", 6: "svg", 7: "bmp"}
	return formats[i]
}

func NewMedia(mediaType string) *MediaType {
	stringMap := map[string]MediaType{"image": ImageMedia, "video": VideoMedia}
	str, ok := stringMap[mediaType]
	if !ok {
		return nil
	}
	return &str
}

func (t *MediaType) String() string {
	typeMap := map[MediaType]string{ImageMedia: "image", VideoMedia: "video"}
	mType, ok := typeMap[*t]
	if !ok {
		return ""
	}
	return mType
}

func (c ContentType) GetPathSlice(ownerID string) []string {
	rootTree := [3]string{"public", "users", ownerID}
	contentTree := map[ContentType][]string{
		AvatarContent: {"profile", "avatars"},
		AlbumContent:  {"profile", "albums"},
		FavContent:    {"profile", "favorites"},
		ImageContent:  {"content", "images"},
		VideoContent:  {"content", "videos"},
	}
	return append(rootTree[:], contentTree[c]...)
}

func (c ContentType) GetPath(ownerID string) string {
	pathTree := c.GetPathSlice(ownerID)
	return strings.Join(pathTree, "/")
}

func GetDefaultImageSizes() map[string][2]int32 {
	sizeMap := map[string][2]int32{
		"xl":        {1080, 1920},
		"lg":        {720, 1280},
		"md":        {480, 854},
		"sm":        {360, 640},
		"xs":        {240, 426},
		"thumbnail": {144, 256},
	}

	return sizeMap
}
