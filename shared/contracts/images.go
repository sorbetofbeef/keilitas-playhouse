package contracts

type Orientation int

const (
	PORTRAIT Orientation = iota
	LANDSCAPE
)

var OrientationMap = map[string]Orientation{"PORTRAIT": PORTRAIT, "LANDSCAPE": LANDSCAPE}

var OrientationStringMap = map[Orientation]string{PORTRAIT: "PORTRAIT", LANDSCAPE: "LANDSCAPE"}
