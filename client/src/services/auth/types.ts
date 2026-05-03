interface LoginRequestPayload {
  [k: string]: string
  email: string
  password: string
}

interface RegisterRequestPayload {
  [k: string]: string
  username: string
  email: string
  password: string
  confirm_password: string
}

export type { LoginRequestPayload, RegisterRequestPayload }
