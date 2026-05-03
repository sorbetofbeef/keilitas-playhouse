FROM alpine:3.18.12
WORKDIR /app

COPY public public
COPY shared shared
COPY build build

ENTRYPOINT [ "build/image-processor" ]
