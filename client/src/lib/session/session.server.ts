import { useSession } from '@tanstack/react-start/server'

export const authSession = async () => {
  console.log('session secret: ', process.env.SESSION_SECRET)
  console.log('node env: ', process.env.NODE_ENV)
  return await useSession<{ user_id: string }>({
    name: 'auth-session',
    password: process.env.SESSION_SECRET ?? '12345678901234567890123456789012', // 32+ characters
    cookie: {
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'lax', // CSRF protection
      httpOnly: true, // XSS protection
      maxAge: 7 * 24 * 60 * 60, // 7 days
    },
  })
}
