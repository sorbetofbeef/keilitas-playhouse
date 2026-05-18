export enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  SUBSCRIBER = 'subscriber',
  USER = 'user',
  GUEST = 'guest',
}

export interface AuthModel {
  [k: string]: string | Date
  user_id: string
  username: string
  user_email: string
  access_token: string
  refresh_token: string
  access_expirey: Date
  refresh_expirey: Date
}

export interface UpdateAuthFromUser {
  [k: string]: string | undefined
  user_id: string
  username?: string
  user_email?: string
}
