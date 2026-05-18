import { createFileRoute } from '@tanstack/react-router'
import { authenticateUser } from '@/services/auth/auth.server'

export const Route = createFileRoute('/api/v1/public/login')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await authenticateUser(data, {
          withCredentials: credentials === 'include',
          cache,
          keepAlive: keepalive,
          headers,
        })
        if (payload.error) {
          const { data: err, status, statusText } = payload.error
          return new Response(JSON.stringify(err), { status, statusText })
        }
        console.log('From Login POST Route: ', payload.data)
        return new Response(JSON.stringify(payload.data), {
          headers: { 'Content-Type': 'application/json' },
        })
      },
    },
  },
})
