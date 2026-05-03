import type { ImageConfig } from './image'

export interface UserModel {
  [k: string]: string | undefined | ImageConfig
  id?: string
  username: string
  email: string
  about_me?: string
  avatar_config: ImageConfig
  password?: string
  created_at?: string
  updated_at?: string
}
