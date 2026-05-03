import type { AxiosResponse } from 'axios'

interface CustomError extends Error {
  code: number
  info: AxiosResponse
}

export class ErrorResponse extends Error implements CustomError {
  code: number
  info: AxiosResponse
  constructor(message: string, res: AxiosResponse) {
    super(message)
    this.code = res.status
    this.info = res
  }
}

type SessionErrorType = 'set' | 'get' | 'delete' | 'update'

export class SessionError extends Error {
  constructor(type: SessionErrorType = 'get') {
    const msg = `Failed to ${type} session data...`
    super(msg)
  }
}

export class AuthorizationError extends Error {
  constructor(message = 'Access Denied...') {
    super(message)
    this.name = 'AuthorizationError'
  }
}

export class AuthenticationError extends Error {
  constructor(message = 'Invalid credentials...') {
    super(message)
    this.name = 'AuthenticationError'
  }
}

export class InvalidDataError extends Error {
  constructor(message = "Data isn't valid") {
    super(message)
    this.name = 'InvalidDataError'
  }
}

export class UnknownError extends Error {
  constructor(message = 'Something went wrong') {
    super(message)
    this.name = 'UnknownError'
  }
}
