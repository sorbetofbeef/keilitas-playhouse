import * as z from 'zod'

const passwordSchema = z
  .string()
  .trim()
  .min(8, { error: 'Passwords must contain at least eight characters' })
  .refine((pw) => /[A-Z]/.test(pw), {
    error: 'Passwords require at least one uppercase letter',
  })
  .refine((pw) => /[a-z]/.test(pw), {
    error: 'Passwords require at least one lowercase letter',
  })
  .refine((pw) => /[0-9]/.test(pw), {
    error: 'Passwords require at least one number',
  })
  .refine((pw) => /[!@#$%^&*\-_()><]/.test(pw), {
    error:
      'Passwords require at least one special character of: !, @, #, $, %, ^, &, *, -, _, (, ), <, >',
  })

const RegisterValidation = z
  .object({
    username: z.string().min(3).trim(),
    email: z.email().min(5).trim().toLowerCase(),
    password: passwordSchema,
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    error: 'Passwords must match',
    path: ['confirm_password'],
  })

const LoginValidation = z.object({
  email: z.email().trim().toLowerCase(),
  password: passwordSchema,
})

const AuthUserValidation = z.object({
  user_id: z.string().min(1),
  username: z.string().min(3),
  user_email: z.email().min(5),
  user_role: z.enum(['user', 'guest', 'admin', 'creator']).optional(),
  access_token: z.jwt({ alg: 'HS256' }),
  refresh_token: z.jwt({ alg: 'HS256' }),
  access_expirey: z.date(),
  refresh_expirey: z.date(),
})

export { LoginValidation, RegisterValidation, AuthUserValidation }
