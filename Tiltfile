# Load the restart_process extension
load('ext://restart_process', 'docker_build_with_restart')

### K8s Config ###

k8s_yaml('./infra/development/k8s/secrets.yaml')
k8s_yaml('./infra/development/k8s/app-config.yaml')

### End of K8s Config ###
# ### Client PostgresqlDB ###
k8s_yaml('./infra/development/k8s/postgress-db-deployment.yaml')

# Configure the resource in the Tilt UI
k8s_resource(
    'postgres-db',
    port_forwards='5432:5432',
    labels=['database']
)
# End Client PostgresqlDB ###
# ### RabbitMQ ###

k8s_yaml('./infra/development/k8s/rabbitmq-stateful-set.yaml')
k8s_resource('rabbitmq', port_forwards=[5672, 15672], labels='tooling')

# ### End RabbitMQ ###
### API Gateway ###

gateway_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/api-gateway ./services/api-gateway/cmd/*.go'
if os.name == 'nt':
  gateway_compile_cmd = './infra/development/docker/api-gateway-build.bat'

local_resource(
  'api-gateway-compile',
  gateway_compile_cmd,
  deps=['./services/api-gateway', './shared'], labels="compiles")


docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-api-gateway',
  '.',
  entrypoint=['/app/build/api-gateway'],
  dockerfile='./infra/development/docker/api-gateway.Dockerfile',
  only=[
    './build/api-gateway',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/api-gateway-deployment.yaml')
k8s_resource('api-gateway', port_forwards=8081,
             resource_deps=['api-gateway-compile'], labels="services")
             # resource_deps=['api-gateway-compile', 'rabbitmq'], labels="services")

### End of API Gateway ###
### Auth Service ###

auth_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/auth-service ./services/auth-service/cmd/main.go'
if os.name == 'nt':
 auth_compile_cmd = './infra/development/docker/auth-build.bat'

local_resource(
  'auth-service-compile',
  auth_compile_cmd,
  deps=['./services/auth-service', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-auth-service',
  '.',
  entrypoint=['/app/build/auth-service'],
  dockerfile='./infra/development/docker/auth-service.Dockerfile',
  only=[
    './build/auth-service',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/auth-service-deployment.yaml')
k8s_resource('auth-service', resource_deps=['auth-service-compile'], labels="services")
# k8s_resource('auth-service', resource_deps=['auth-service-compile', 'rabbitmq'], labels="services")

### End of Auth Service ###
### User Service ###

user_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/user-service ./services/user-service/cmd/main.go'
if os.name == 'nt':
 user_compile_cmd = './infra/development/docker/user-build.bat'

local_resource(
  'user-service-compile',
  user_compile_cmd,
  deps=['./services/user-service', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-user-service',
  '.',
  entrypoint=['/app/build/user-service'],
  dockerfile='./infra/development/docker/user-service.Dockerfile',
  only=[
    './build/user-service',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/user-service-deployment.yaml')
k8s_resource('user-service', resource_deps=['user-service-compile'], labels="services")
# k8s_resource('user-service', resource_deps=['user-service-compile', 'rabbitmq'], labels="services")

### End of User Service ###
### Image Service ###

image_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/image-service ./services/image-service/cmd/main.go'
if os.name == 'nt':
 image_compile_cmd = './infra/development/docker/image-build.bat'

local_resource(
  'image-service-compile',
  image_compile_cmd,
  deps=['./services/image-service', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-image-service',
  '.',
  entrypoint=['/app/build/image-service'],
  dockerfile='./infra/development/docker/image-service.Dockerfile',
  only=[
    './build/image-service',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/image-service-deployment.yaml')
k8s_resource('image-service', resource_deps=['image-service-compile'], labels="services")
# k8s_resource('image-service', resource_deps=['image-service-compile', 'rabbitmq'], labels="services")

### End of Image Service ###
### Video Service ###

video_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/video-service ./services/video-service/cmd/main.go'
if os.name == 'nt':
 video_compile_cmd = './infra/development/docker/video-build.bat'

local_resource(
  'video-service-compile',
  video_compile_cmd,
  deps=['./services/video-service', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-video-service',
  '.',
  entrypoint=['/app/build/video-service'],
  dockerfile='./infra/development/docker/video-service.Dockerfile',
  only=[
    './build/video-service',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/video-service-deployment.yaml')
k8s_resource('video-service', resource_deps=['video-service-compile'], labels="services")
### End of Video Service ###
### Video Processor Service ###

vidproc_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/video-processor ./services/video-processor/cmd/*.go'
if os.name == 'nt':
 vidproc_compile_cmd = './infra/development/docker/vidproc-build.bat'

local_resource(
  'video-processor-compile',
  vidproc_compile_cmd,
  deps=['./services/video-processor', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-video-processor',
  '.',
  entrypoint=['/app/build/video-processor'],
  dockerfile='./infra/development/docker/video-processor.Dockerfile',
  only=[
    './build/video-processor',
    './public',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./public', '/app/public'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/video-processor-deployment.yaml')
k8s_resource('video-processor', resource_deps=['video-processor-compile'], labels="services")

### End of Video Processor Service ###
### Image Processor Service ###

imgproc_compile_cmd = 'CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o build/image-processor ./services/image-processor/cmd/*.go'
if os.name == 'nt':
 imgproc_compile_cmd = './infra/development/docker/imgproc-build.bat'

local_resource(
  'image-processor-compile',
  imgproc_compile_cmd,
  deps=['./services/image-processor', './shared'], labels="compiles")

docker_build_with_restart(
  'sorbetofbeef/keilitas-playhouse-image-processor',
  '.',
  entrypoint=['/app/build/image-processor'],
  dockerfile='./infra/development/docker/image-processor.Dockerfile',
  only=[
    './build/image-processor',
    './public',
    './shared',
  ],
  live_update=[
    sync('./build', '/app/build'),
    sync('./public', '/app/public'),
    sync('./shared', '/app/shared'),
  ],
)

k8s_yaml('./infra/development/k8s/image-processor-deployment.yaml')
k8s_resource('image-processor', resource_deps=['image-processor-compile'], labels="services")

### End of Image Processor Service ###
### Web Frontend ###
docker_build(
  'sorbetofbeef/keilitas-playhouse-client',
  '.',
  live_update=[
      sync('./client/src', '/app/src'),
      sync('./client/public', '/app/public'),
  ],
  dockerfile='./infra/development/docker/client.Dockerfile'
)

k8s_yaml('./infra/development/k8s/client-deployment.yaml')
k8s_resource('client', port_forwards='3000:3000', resource_deps=['postgres-db'], labels="frontend")


### End of Web Frontend ###
