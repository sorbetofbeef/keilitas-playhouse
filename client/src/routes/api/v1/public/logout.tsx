import { createFileRoute } from '@tanstack/react-router'
import { deauthenticateUser } from '@/services/auth/auth.server'

export const Route = createFileRoute('/api/v1/public/logout')({
  server: {
    handlers: {
      POST: async () => {
        await deauthenticateUser()
        return new Response(
          JSON.stringify({ message: 'Logged out successfuly' }),
        )
      },
    },
  },
})
