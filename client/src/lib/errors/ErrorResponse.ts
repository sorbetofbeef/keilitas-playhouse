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
