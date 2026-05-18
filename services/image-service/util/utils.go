// Package util
package util

func PointTo[T any](v T) *T {
	return &v
}

func GetDefaultImageSizes() map[string][2]int32 {
	sizeMap := map[string][2]int32{
		"xl":        {720, 1280},
		"lg":        {540, 960},
		"md":        {480, 854},
		"sm":        {360, 640},
		"xs":        {240, 426},
		"thumbnail": {144, 256},
	}

	return sizeMap
}
