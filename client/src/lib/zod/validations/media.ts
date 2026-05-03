import { ValidationErrors } from "@/lib/errors/validation-errors"
import { IMAGE_NAME_SCHEMA, IMAGE_SCHEMA } from "../schemas/media"

interface ValidationCheck {
  ok: boolean
  input: string
  errors?: Array<ValidationErrors>
}

const validateImage = (file: File, name: string): ValidationCheck => {
  const result = IMAGE_SCHEMA.safeParse(file)
  const check: ValidationCheck = { ok: true, input: name }
  let errors: Array<ValidationErrors> = []
  if (!result.success) {
    const err = new ValidationErrors()
    err.set(name, result.error.issues)
    errors = [...errors, err]
    check.ok = false
  }
  const nameResult = IMAGE_NAME_SCHEMA.safeParse(file.name)
  if (!nameResult.success) {
    const err = new ValidationErrors()
    err.set(name, nameResult.error.issues)
    errors = [...errors, err]
    check.ok = false
  }
  check.errors = errors
  return check
}

export { validateImage }
