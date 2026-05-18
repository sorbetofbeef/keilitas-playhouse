// Package probe
package probe

import (
	"fmt"
	"log"
	"os/exec"
	"strings"
	"time"
)

type ProbeFlags struct {
	LogLevel        string
	ShowEntries     string
	PrintFormat     string
	NoPrintWrappers string
	NoKey           string
}

func CreateFlags() *ProbeFlags {
	return &ProbeFlags{
		LogLevel:        "-v",
		ShowEntries:     "-show_entries",
		PrintFormat:     "-of",
		NoPrintWrappers: "noprint_wrappers",
		NoKey:           "nokey",
	}
}

type FFProbe struct {
	cmd         string
	logLevel    string
	format      string
	showEntries string
	printFormat string
	nw          int
	nk          int
	f           *ProbeFlags
}

func NewFFProbe() *FFProbe {
	return &FFProbe{
		cmd:         "ffprobe",
		logLevel:    "error",
		showEntries: "format",
		format:      "duration",
		printFormat: "default",
		nw:          1,
		nk:          1,
		f:           CreateFlags(),
	}
}

type Prober interface {
	GetDuration(input string) (time.Duration, error)
}

func (f *FFProbe) GetDuration(input string) (time.Duration, error) {
	args := []string{
		f.f.LogLevel, f.logLevel,
		f.f.ShowEntries, fmt.Sprintf("%s=%s", f.showEntries, f.format),
		f.f.PrintFormat, fmt.Sprintf("%s=%s=%d:%s=%d", f.printFormat, f.f.NoPrintWrappers, f.nw, f.f.NoKey, f.nk),
		input,
	}

	b, err := exec.Command(f.cmd, args...).Output()
	if err != nil {
		return 0, err
	}

	output := strings.TrimSpace(string(b)) + "s"

	duration, err := time.ParseDuration(output)
	if err != nil {
		return 0, err
	}

	log.Printf("duration: %v", duration)

	return duration, nil
}
