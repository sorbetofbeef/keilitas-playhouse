import type { $ZodIssue } from "zod/v4/core"

class ValidationErrors extends Error {
  errors: Record<string, Array<$ZodIssue>>
  constructor() {
    super()
    this.message = "Validation Error"
    this.errors = {}
  }

  set(name: string, issues: Array<$ZodIssue>) {
    this.errors[name] = [...issues]
  }

  get(name: string) {
    return this.errors[name]
  }
  values() {
    return Object.values(this.errors)
  }
  keys() {
    return Object.keys(this.errors)
  }
  entries() {
    return Object.entries(this.errors)
  }
  clear() {
    this.errors = {}
  }
}

export { ValidationErrors }
