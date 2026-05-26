// Package hls
package hls

import (
	"fmt"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/services/video-processor/internal/infra/constants"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/types"
)

// type Quality struct {
// 	Name    string
// 	Bitrate string
// 	Maxrate string
// 	BufSize string
// 	Profile string
// 	Preset  string
// 	Segment string
// 	Output  string
// }

var presets = [2]string{"low", "high"}

//	args    = []string{
//		"-y", // Overwrite output files
//		"-i", "input.mp4",
//
//		// Map streams for variable stream mapping
//
//		// 1080p configuration
//		"-map", "0:v", "-map", "0:a",
//		"-c:v:0", "libx264", "-b:v:0", "4500k", "-maxrate:0", "4815k", "-bufsize:0", "6750k",
//		"-s:v:0", "1920x1080", "-profile:v:0", "high", "-preset:v:0", "slow",
//
//		// 720p configuration
//		"-map", "0:v", "-map", "0:a",
//		"-c:v:1", "libx264", "-b:v:1", "2500k", "-maxrate:1", "2675k", "-bufsize:1", "3750k",
//		"-s:v:1", "1280x720", "-profile:v:1", "main", "-preset:v:1", "medium",
//
//		// 480p configuration
//		"-map", "0:v", "-map", "0:a",
//		"-c:v:2", "libx264", "-b:v:2", "1000k", "-maxrate:2", "1070k", "-bufsize:2", "1500k",
//		"-s:v:2", "854x480", "-profile:v:2", "baseline", "-preset:v:2", "fast",
//
//		// Audio configuration
//		"-c:a", "aac", "-b:a", "128k", "-ac", "2",
//
//		// Keyframe & Adaptive HLS (fMP4) settings
//		"-g", "48", "-sc_threshold", "0",
//		"-f", "hls",
//		"-hls_time", "4",
//		"-hls_playlist_type", "vod",
//		"-hls_flags", "independent_segments",
//		"-hls_segment_type", "fmp4",
//		"-master_pl_name", "master.m3u8",
//		"-var_stream_map", "v:0,a:0 v:1,a:1 v:2,a:2",
//		"-hls_segment_filename", filepath.Join(outputDir, "v%v/data%d.m4s"),
//		filepath.Join(outputDir, "v%v/playlist.m3u8"),
//	}

type FFMpeg struct {
	T *ThumbnailCmd
	H *HLSCmd
}

func NewFFMpeg(isPortrait bool) *FFMpeg {
	return &FFMpeg{
		T: NewThumbCmd(isPortrait),
		H: NewHLSCmd(isPortrait),
	}
}

type HLSFlags struct {
	AutoAccept    string
	Input         string
	FilterComplex string
	Preset        string
	Profile       string
	GroupSize     string
	ScThreshold   string
	Map           string
	Codec         map[string]string
	BitRate       map[string]string
	MaxRate       map[string]string
	BufSize       map[string]string
	AudioBitRate  map[string]string
	AudioCodec    map[string]string
	Format        string
	SegDuration   string
	SegType       string
	PLType        string
	HLSFlags      string
	PLName        string
	StreamMap     string
	SegFilename   string
}

type ThumbFlags struct {
	Input   string
	VFilter string
	Frames  string
	Quality string
}

type ThumbnailCmd struct {
	fps    string
	scale  string
	frames int
	q      int
	f      *ThumbFlags
	output string
}

func PopulateThumbFlags() *ThumbFlags {
	return &ThumbFlags{
		Input:   "-i",
		VFilter: "-vf",
		Frames:  "-frames:v",
		Quality: "-q:v",
	}
}

func NewThumbCmd(isPortrait bool) *ThumbnailCmd {
	var scale string
	if isPortrait {
		scale = "scale=256:144:force_original_aspect_ratio=decrease,pad=256:144:(ow-iw)/2:(oh-ih)/2"
	} else {
		scale = "scale=256,-1"
	}

	return &ThumbnailCmd{
		fps:    "fps",
		scale:  scale,
		frames: 5,
		q:      2,
		f:      PopulateThumbFlags(),
		output: "thumb_%03d.jpg",
	}
}

func (t *ThumbnailCmd) CreateArgs(tmp *domain.TmpVideo) ([]string, error) {
	frames := tmp.Duration.Seconds() / 6
	interval := int(frames)
	fps := fmt.Sprintf("1/%d", interval)
	fpsFilter := fmt.Sprintf("%s=%s", t.fps, fps)
	filter := fmt.Sprintf("%s,%s", fpsFilter, t.scale)
	outputDir := fmt.Sprintf("%s/%s", tmp.Path, "thumbnail")

	if err := os.MkdirAll(outputDir, constants.DIR); err != nil {
		return nil, err
	}

	return []string{
		t.f.Input, tmp.SrcPath,
		t.f.VFilter, filter,
		t.f.Frames, strconv.Itoa(t.frames),
		t.f.Quality, strconv.Itoa(t.q),
		fmt.Sprintf("%s/%s", outputDir, t.output),
	}, nil
}

type HLSCmd struct {
	fc            string
	fcHigh        string
	fcLow         string
	mapLabels     map[string]string
	preset        string
	profile       string
	groupSize     string
	scThreshold   string
	res           map[string][2]int32
	codec         string
	bitRate       map[string]string
	audioCodec    string
	maxRate       map[string]string
	bufSize       map[string]string
	audioBitRates map[string]string
	segDuration   string
	segType       string
	plType        string
	masterPL      string
	hlsFlags      string
	format        string
	streamMap     string
	segFilename   string
	output        string
	f             *HLSFlags
}

func PopulateHLSFlags() *HLSFlags {
	return &HLSFlags{
		AutoAccept:    "-y",
		Input:         "-i",
		FilterComplex: "-filter_complex",
		Preset:        "-preset",
		GroupSize:     "-g",
		ScThreshold:   "-sc_threshold",
		Profile:       "-profile:v",
		Map:           "-map",
		Codec:         map[string]string{presets[1]: "-c:v:0", presets[0]: "-c:v:1"},
		BitRate:       map[string]string{presets[1]: "-b:v:0", presets[0]: "-b:v:1"},
		AudioCodec:    map[string]string{presets[1]: "-c:a:0", presets[0]: "-c:a:1"},
		AudioBitRate:  map[string]string{presets[1]: "-b:a:0", presets[0]: "-b:a:1"},
		MaxRate:       map[string]string{presets[1]: "-maxrate:v:0", presets[0]: "-maxrate:v:1"},
		BufSize:       map[string]string{presets[1]: "-bufsize:v:0", presets[0]: "-bufsize:v:1"},
		Format:        "-f",
		SegType:       "-hls_segment_type",
		SegDuration:   "-hls_time",
		PLType:        "-hls_playlist_type",
		HLSFlags:      "-hls_flags",
		PLName:        "-master_pl_name",
		StreamMap:     "-var_stream_map",
		SegFilename:   "-hls_segment_filename",
	}
}

func NewHLSCmd(isPortrait bool) *HLSCmd {
	var wh string
	var hh string
	var wl string
	var hl string
	if isPortrait {
		wh = "1080"
		hh = "1920"
		wl = "360"
		hl = "640"
	} else {
		wh = "1920"
		hh = "1080"
		wl = "640"
		hl = "360"
	}

	return &HLSCmd{
		fc:            "[0:v]split=2[v1][v2];",
		fcHigh:        fmt.Sprintf("[v1]scale=w=%s:h=%s:force_original_aspect_ratio=decrease[v1out];", wh, hh),
		fcLow:         fmt.Sprintf("[v2]scale=w=%s:h=%s:force_original_aspect_ratio=decrease[v2out];", wl, hl),
		mapLabels:     map[string]string{presets[1]: "[v1out]", presets[0]: "[v2out]"},
		preset:        "veryfast",
		groupSize:     "48",
		scThreshold:   "0",
		profile:       "main",
		res:           map[string][2]int32{presets[1]: {1920, 1080}, presets[0]: {640, 360}},
		codec:         "libx264",
		audioCodec:    "aac",
		bitRate:       map[string]string{presets[1]: "5000k", presets[0]: "800k"},
		audioBitRates: map[string]string{presets[1]: "192k", presets[0]: "96k"},
		maxRate:       map[string]string{presets[1]: "5350k", presets[0]: "856k"},
		bufSize:       map[string]string{presets[1]: "7500k", presets[0]: "1200k"},
		format:        "hls",
		segType:       "fmp4",
		segDuration:   "6",
		plType:        "vod",
		masterPL:      "master.m3u8",
		hlsFlags:      "independent_segments",
		streamMap:     "v:0,a:0 v:1,a:1",
		segFilename:   "v%v/file%03d.m4s",
		output:        "v%v/index.m3u8",
		f:             PopulateHLSFlags(),
	}
}

type Transcoder interface {
	GenerateHLS(tmpVideo *domain.TmpVideo) (map[string]*types.Varients, error)
	GeneratePreviews(tmpVideo *domain.TmpVideo) ([]*types.Details, error)
}

func (f *HLSCmd) CreateArgs(tmp *domain.TmpVideo) []string {
	segments := fmt.Sprintf("%s/%s", tmp.Path, f.segFilename)
	output := fmt.Sprintf("%s/%s", tmp.Path, f.output)

	fc := fmt.Sprintf("%s%s%s", f.fc, f.fcHigh, f.fcLow)

	return []string{
		f.f.Input, tmp.SrcPath,
		f.f.FilterComplex, fc,
		f.f.Preset, f.preset,
		f.f.GroupSize, f.groupSize,
		f.f.ScThreshold, f.scThreshold,
		f.f.Profile, f.profile,
		f.f.Map, f.mapLabels[presets[1]], f.f.Codec[presets[1]], f.codec, f.f.BitRate[presets[1]], f.bitRate[presets[1]], f.f.MaxRate[presets[1]], f.maxRate[presets[1]], f.f.BufSize[presets[1]], f.bufSize[presets[1]],
		f.f.Map, f.mapLabels[presets[0]], f.f.Codec[presets[0]], f.codec, f.f.BitRate[presets[0]], f.bitRate[presets[0]], f.f.MaxRate[presets[0]], f.maxRate[presets[0]], f.f.BufSize[presets[0]], f.bufSize[presets[0]],
		f.f.Map, "0:a", f.f.AudioCodec[presets[1]], f.audioCodec, f.f.AudioBitRate[presets[1]], f.audioBitRates[presets[1]],
		f.f.Map, "0:a", f.f.AudioCodec[presets[0]], f.audioCodec, f.f.AudioBitRate[presets[0]], f.audioBitRates[presets[0]],
		f.f.Format, f.format,
		f.f.SegDuration, f.segDuration,
		f.f.PLType, f.plType,
		f.f.SegType, f.segType,
		f.f.HLSFlags, f.hlsFlags,
		f.f.PLName, f.masterPL,
		f.f.StreamMap, f.streamMap,
		f.f.SegFilename, segments,
		output,
	}
}

func (f *FFMpeg) GenerateHLS(tmpVideo *domain.TmpVideo) (map[string]*types.Varients, error) {
	args := f.H.CreateArgs(tmpVideo)

	for _, arg := range args {
		log.Printf("%s\n", arg)
	}

	vone := strings.Join([]string{tmpVideo.Path, "v0"}, constants.SEP)
	vtwo := strings.Join([]string{tmpVideo.Path, "v1"}, constants.SEP)
	if err := os.MkdirAll(vone, constants.DIR); err != nil {
		return nil, err
	}
	if err := os.MkdirAll(vtwo, constants.DIR); err != nil {
		return nil, err
	}

	voneInfo, err := os.Stat(vone)
	if err != nil {
		return nil, err
	}

	vtwoInfo, err := os.Stat(vtwo)
	if err != nil {
		return nil, err
	}

	log.Printf("v1: %s", voneInfo.Name())
	log.Printf("v2: %s", vtwoInfo.Name())

	cmd := exec.Command("ffmpeg", args...)
	if err := cmd.Run(); err != nil {
		return nil, fmt.Errorf("cmd.Run: %v", err)
	}

	varient := map[string]*types.Varients{
		"main": {
			Path: filepath.Join(tmpVideo.Path, "master.m3u8"),
			Alt:  tmpVideo.Alt,
			Res:  f.H.res["high"],
		},
		"high": {
			Path: vone,
			Alt:  tmpVideo.Alt,
			Res:  f.H.res["high"],
		},
		"low": {
			Path: vtwo,
			Alt:  tmpVideo.Alt,
			Res:  f.H.res["low"],
		},
	}

	log.Printf("Success! Transcoded video saved to: %s", varient["high"].Path)
	return varient, nil
}

func (f *FFMpeg) GeneratePreviews(tmpVideo *domain.TmpVideo) ([]*types.Details, error) {
	args, err := f.T.CreateArgs(tmpVideo)
	if err != nil {
		return nil, err
	}

	for _, arg := range args {
		log.Printf("%s\n", arg)
	}

	cmd := exec.Command("ffmpeg", args...)
	if err := cmd.Run(); err != nil {
		return nil, err
	}
	thumbs := []*types.Details{}
	for i := range 5 {
		thumb := types.Details{
			Filename:   fmt.Sprintf("thumb_00%d.jpg", i+1),
			IsPortrait: tmpVideo.IsPortrait,
			Varients: map[string]*types.Varients{
				"thumbnail": {
					Alt:  tmpVideo.Alt,
					Path: fmt.Sprintf("%s/thumbnail/thumb_00%d.jpg", tmpVideo.Path, i+1),
					Res:  [2]int32{180, 360},
				},
			},
		}
		thumbs = append(thumbs, &thumb)

		log.Printf("Preview %d Complete!\nThumbnail saved to %s", i, thumb.Varients["thumbnail"].Path)
	}

	return thumbs, nil
}
