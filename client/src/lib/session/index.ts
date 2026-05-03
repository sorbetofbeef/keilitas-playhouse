import { useSession } from '@tanstack/react-start/server'

export const accessSession = async () => {}

export const createSession = async () => {
  return useSession<{ user_id: string }>({
    name: 'auth-session',
    password: process.env.SESSION_SECRET!, // 32+ characters
    cookie: {
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'lax', // CSRF protection
      httpOnly: true, // XSS protection
      maxAge: 7 * 24 * 60 * 60, // 7 days
    },
  })
}
