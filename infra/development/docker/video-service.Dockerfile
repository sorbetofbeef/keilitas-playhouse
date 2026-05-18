FROM alpine:3.18.12
WORKDIR /app

COPY shared shared
COPY build build

ENTRYPOINT [ "build/video-service" ]
