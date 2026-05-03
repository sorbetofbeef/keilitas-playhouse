export class WorkerError extends Error {
  redirect?: { to: string; viewTransition: boolean }
  constructor(message: string, redirect: { to: string }) {
    super()
    this.message = message
    this.redirect = { ...redirect, viewTransition: true }
  }
}
