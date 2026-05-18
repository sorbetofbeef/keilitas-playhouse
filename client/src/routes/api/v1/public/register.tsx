import { createFileRoute } from '@tanstack/react-router'
import { registerUser } from '@/services/auth/auth.server'

export const Route = createFileRoute('/api/v1/public/register')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await registerUser(data, {
          withCredentials: credentials === 'include',
          cache,
          keepAlive: keepalive,
          headers,
        })
        if (payload.error) {
          const { data: err, status, statusText } = payload.error
          return new Response(JSON.stringify(err), { status, statusText })
        }
        return Response.json(payload.data)
      },
    },
  },
})
