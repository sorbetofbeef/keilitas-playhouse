import type { Details } from "./processor"

export interface UserModel {
  [k: string]: string | undefined | Details
  id: string
  username: string
  email: string
  about_me?: string
  avatar_config: Details
  created_at?: string
  updated_at?: string
}
