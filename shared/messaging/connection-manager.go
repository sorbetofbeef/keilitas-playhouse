package messaging

import (
	"log"
	"net/http"
	"sync"

	"github.com/gorilla/websocket"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/contracts"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
)

var ErrConnectionNotFound = errors.New(errors.Request, nil, "ConnectionNotFound", "connection not found")

type connWrapper struct {
	conn  *websocket.Conn
	mutex sync.Mutex
}

type ConnectionManager struct {
	connections map[string]*connWrapper
	mutex       sync.RWMutex
}

var upgrader = websocket.Upgrader{
	CheckOrigin: func(r *http.Request) bool {
		return true
	},
}

func NewConnectionManager() *ConnectionManager {
	return &ConnectionManager{
		connections: make(map[string]*connWrapper),
		mutex:       sync.RWMutex{},
	}
}

func (m *ConnectionManager) Upgrade(w http.ResponseWriter, r *http.Request) (*websocket.Conn, error) {
	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		return nil, errors.New(errors.Request, err, "upgrader.Upgrade")
	}
	return conn, nil
}

func (m *ConnectionManager) Add(id string, conn *websocket.Conn) {
	m.mutex.Lock()
	defer m.mutex.Unlock()
	m.connections[id] = &connWrapper{
		conn:  conn,
		mutex: sync.Mutex{},
	}

	log.Printf("Added connnection %s", id)
}

func (m *ConnectionManager) Remove(id string) {
	m.mutex.Lock()
	defer m.mutex.Unlock()

	delete(m.connections, id)
}

func (m *ConnectionManager) Get(id string) (*websocket.Conn, bool) {
	m.mutex.RLock()
	defer m.mutex.RUnlock()

	wrapper, exists := m.connections[id]
	if !exists {
		return nil, false
	}
	return wrapper.conn, exists
}

func (m *ConnectionManager) SendMessage(id string, message contracts.WSMessage) error {
	m.mutex.RLock()
	wrapper, exists := m.connections[id]
	m.mutex.RUnlock()

	if !exists {
		return ErrConnectionNotFound
	}

	wrapper.mutex.Lock()
	defer wrapper.mutex.Unlock()

	return wrapper.conn.WriteJSON(message)
}
