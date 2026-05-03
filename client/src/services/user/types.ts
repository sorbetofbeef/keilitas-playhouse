interface AvatarConfigResponse {
  [k: string]: string
  owner_id: string
  filename: string
  upload_url: string
}

interface UpdateUserResponse {
  [k: string]: string | AvatarConfigResponse
  id: string
  email: string
  username: string
  avatar: AvatarConfigResponse
  updated_at: string
}

interface AvatarOpts {
  [k: string]: string
  filename: string
}

interface UpdateUserRequestPayload {
  [k: string]: string | AvatarOpts
  email: string
  username: string
  avatar_opts: AvatarOpts
}
