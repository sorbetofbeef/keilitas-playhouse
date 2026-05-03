package main

import (
	pbi "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/images"
)

func CreateEmptyMap[T any](values map[string]*T) map[string]*T {
	protoMap := make(map[string]*T, len(values))
	for k, v := range values {
		protoMap[k] = v
	}
	return protoMap
}

func ParseImageConfigFromImageProto(image *pbi.Image) *ImageConfig {
	pbConfig := image.GetImageConfig()
	imageConfig := &ImageConfig{
		IsPortrait: pbConfig.GetIsPortrait(),
		Filename:   pbConfig.GetFilename(),
	}
	configItems := pbConfig.GetConfig()
	if configItems != nil {
		config := make(map[string]*ConfigItem, len(configItems))
		for size, opts := range configItems {
			res := opts.GetRes()
			config[size] = &ConfigItem{
				Alt:  opts.GetAlt(),
				Path: opts.GetPath(),
				Res:  [2]int32{res.GetX(), res.GetY()},
			}
		}
		imageConfig.Config = config
	}
	return imageConfig
}
