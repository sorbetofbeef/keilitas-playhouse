package domain

import pbu "github.com/sorbetofbeef/keilitas-playhouse/shared/proto/users"

type Config struct {
	Path string   `json:"path" bson:"path"`
	Alt  string   `json:"alt" bson:"alt"`
	Res  [2]int32 `json:"res" bson:"res"`
}

type AvatarConfig struct {
	ID         string             `json:"avatar_id" bson:"-"`
	OwnerID    string             `json:"owner_id" bson:"-"`
	Filename   string             `json:"filename" bson:"filename"`
	IsPortrait bool               `json:"is_portrait" bson:"is_portrait"`
	Config     map[string]*Config `json:"config" bson:"config"`
}

func (a *AvatarConfig) ToProto() *pbu.AvatarConfig {
	avatarConfig := pbu.AvatarConfig{
		Filename:   a.Filename,
		IsPortrait: a.IsPortrait,
	}

	configs := a.Config
	if configs != nil {
		config := make(map[string]*pbu.Config, len(configs))
		for size, conf := range configs {
			config[size] = conf.ToProto()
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
