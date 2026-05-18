package ws

type WebSocketConnMgr struct {
	*imgProcessorConnMgr
	*eventsConnMgr
	*vidProcessorConnMgr
}

func NewWebSocketConnMgr() *WebSocketConnMgr {
	return &WebSocketConnMgr{
		NewImgProcessorConnMgr(),
		NewEventsConnMgr(),
		NewVidProcessorConnMgr(),
	}
}
