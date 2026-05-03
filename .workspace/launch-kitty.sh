#!/usr/bin/bash

export DOCKER_HOST="unix://$XDG_RUNTIME_DIR/docker.sock"
export DATABASE_URL="postgres://me@localhost:5432/k-playhouse"

main() {
  path="$1"

  kitty --session "${HOME}/projects/${path}/.workspace/launch-ide.kitty-session"
}

main "$1"
