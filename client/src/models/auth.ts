export enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  SUBSCRIBER = 'subscriber',
  USER = 'user',
  GUEST = 'guest',
}

export interface AuthModel {
  [k: string]: string | undefined
  user_id: string
  username: string
  user_email: string
  access_token: string
  access_expirey: string
}

export interface UpdateAuthFromUser {
  [k: string]: string | undefined
  user_id: string
  username?: string
  user_email?: string
}
