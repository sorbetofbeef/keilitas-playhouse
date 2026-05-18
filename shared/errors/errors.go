// Package errors
package errors

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
)

type Err interface {
	Error() string
}

type (
	ErrorIndex int
)

const (
	API ErrorIndex = iota
	Cloud
	Database
	Request
	Access
	Authentication
	Authorization
	Encoding
	Decoding
	NotFound
	Internal
	Token
	Transcoding
	Unknown
	System
)

type ErrorMessage struct {
	status int
	msg    [2]string
	source string
}

var (
	/* 0 */ api *ErrorMessage = &ErrorMessage{status: 400, msg: [2]string{"API ERROR", "api method failed"}}
	/* 1 */ cloud *ErrorMessage = &ErrorMessage{status: 400, msg: [2]string{"CLOUD ERROR", "cloud method failed"}}
	/* 2 */ database *ErrorMessage = &ErrorMessage{status: 500, msg: [2]string{"DATABASE ERROR", "database method failed"}}
	/* 3 */ request *ErrorMessage = &ErrorMessage{status: 400, msg: [2]string{"REQUEST ERROR", "malformed request recieved"}}
	/* 4 */ access *ErrorMessage = &ErrorMessage{status: 401, msg: [2]string{"ACCESS DENIED", "token expired or invalid"}}
	/* 5 */ authentication *ErrorMessage = &ErrorMessage{status: 403, msg: [2]string{"AUTHENTICATION ERROR", "invalid credentials recieved"}}
	/* 6 */ authorization *ErrorMessage = &ErrorMessage{status: 403, msg: [2]string{"AUTHORIZATION ERROR", "role does not have required permissions"}}
	/* 7 */ encoding *ErrorMessage = &ErrorMessage{status: 400, msg: [2]string{"ENCODING ERROR", "failed to encode data stream"}}
	/* 8 */ decoding *ErrorMessage = &ErrorMessage{status: 400, msg: [2]string{"DECODING ERROR", "failed to decode data stream"}}
	/* 9 */ notFound *ErrorMessage = &ErrorMessage{status: 404, msg: [2]string{"NOT FOUND ERROR", "requested asset or data does not exist"}}
	/* 10 */ internal *ErrorMessage = &ErrorMessage{status: 500, msg: [2]string{"INTERNAL ERROR", "internal server error"}}
	/* 11 */ token *ErrorMessage = &ErrorMessage{status: 403, msg: [2]string{"TOKEN ERROR", "malformed or otherwise invalid token found"}}
	/* 12 */ transcoding *ErrorMessage = &ErrorMessage{status: 500, msg: [2]string{"TRANSCODING ERROR", "failed to transcode video file to hls"}}
	/* 13 */ unknown *ErrorMessage = &ErrorMessage{status: 500, msg: [2]string{"UNKNOWN ERROR", "action inexplicately failed"}}
	/* 14 */ system *ErrorMessage = &ErrorMessage{status: 0, msg: [2]string{"SYSTEM ERROR", "service failed to execute properly"}}
)

func (e ErrorMessage) String() string {
	return strings.Join(e.msg[:], ": ")
}

var errorMap = map[ErrorIndex]*ErrorMessage{
	0:  api,
	1:  cloud,
	2:  database,
	3:  request,
	4:  access,
	5:  authentication,
	6:  authorization,
	7:  encoding,
	8:  decoding,
	9:  notFound,
	10: internal,
	11: token,
	12: transcoding,
	13: unknown,
	14: system,
}

type ServerError struct {
	error   error
	status  int
	name    string
	message string
	source  string
}

func (e ErrorIndex) String() string {
	return errorMap[e].String()
}

func New(name ErrorIndex, err error, src string, args ...string) *ServerError {
	em := errorMap[name]
	var msg string
	if len(args) > 0 {
		msg = args[0]
	} else {
		msg = em.msg[1]
	}

	se := &ServerError{
		error:   err,
		status:  em.status,
		name:    em.msg[0],
		message: msg,
		source:  src,
	}

	log.Println("******** ERROR ***********")
	if err != nil {
		log.Printf("\n%s: %s\nSOURCE: %s\nINFO: %v\n", se.name, se.message, se.source, se.error)
	} else {
		log.Printf("\n%s: %s\nSOURCE: %s\n", se.name, se.message, se.source)
	}
	log.Println("**************************")

	return se
}

func (e *ServerError) Error() string {
	return fmt.Sprintf("%s: %s", e.name, e.message)
}

func (e *ServerError) Write(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(e.status)
	res := contracts.APIResponse{
		Data: nil,
		Error: &contracts.APIError{
			Status:     e.status,
			StatusText: http.StatusText(e.status),
			Data:       e.Error(),
		},
	}
	if err := json.NewEncoder(w).Encode(&res); err != nil {
		log.Printf("ERROR: failed to encode json %v", err)
		return
	}
}
