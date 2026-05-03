package domain

type Config struct {
	Alt  string   `json:"alt" bson:"alt"`
	Path string   `json:"path" bson:"path"`
	Res  [2]int32 `json:"res" bson:"res"`
}

type ImageConfig struct {
	ID         string             `json:"id" bson:"-"`
	OwnerID    string             `json:"owner_id" bson:"-"`
	IsPortrait bool               `json:"is_portrait"`
	Filename   string             `json:"filename"`
	Config     map[string]*Config `json:"config" bson:"config,omitempty"`
}
