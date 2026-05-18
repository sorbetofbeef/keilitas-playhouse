// Package constants
package constants

import "os"

type Path string

const (
	SRC   Path = "src"
	DST   Path = "dst"
	THUMB Path = "thumb"
)

const SEP = string(os.PathSeparator)

const DIR os.FileMode = 0o755
