package domain

import (
	pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

type Config struct {
	Path string   `json:"path" bson:"path"`
	Alt  string   `json:"alt" bson:"alt"`
	Res  [2]int32 `json:"res" bson:"res"`
}

type AvatarConfig struct {
	ID      string         `json:"avatar_id" bson:"-"`
	OwnerID string         `json:"owner_id" bson:"-"`
	Details *types.Details `json:"details"`
}

func (a *AvatarConfig) ToProto() *pbu.AvatarConfig {
	avatarConfig := pbu.AvatarConfig{
		Filename:   a.Details.Filename,
		IsPortrait: a.Details.IsPortrait,
	}

	configs := a.Details.Varients
	if configs != nil {
		config := make(map[string]*pbu.Config, len(configs))
		for size, conf := range configs {
			config[size] = &pbu.Config{
				Alt:  conf.Alt,
				Path: conf.Path,
				Res: &pbu.Res{
					X: conf.Res[0],
					Y: conf.Res[1],
				},
			}
		}
		avatarConfig.Config = config
	} else {
		avatarConfig.Config = nil
	}

	return &avatarConfig
}

func (c *Config) ToProto() *pbu.Config {
	return &pbu.Config{
		Alt:  c.Alt,
		Path: c.Path,
		Res:  &pbu.Res{X: c.Res[0], Y: c.Res[1]},
	}
}
