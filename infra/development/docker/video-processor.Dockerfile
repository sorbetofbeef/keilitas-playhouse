FROM alpine:3.18.12
WORKDIR /app

COPY public public
COPY shared shared
COPY build build
RUN apk add --no-cache ffmpeg

ENTRYPOINT [ "build/video-processor" ]
