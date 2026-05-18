// Package service
package service

type httpHandler struct {
	*authService
	*imageService
	*userService
	*videoService
}

func NewHTTPHandler() *httpHandler {
	return &httpHandler{
		newAuthService(),
		newImageService(),
		newUserService(),
		newVideoService(),
	}
}
