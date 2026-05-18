import { createFileRoute } from '@tanstack/react-router'
import { fetchAuthedUser } from '@/services/auth/auth.server'
import { updateUser } from '@/services/user/user.server'
import { authRequestMW } from '@/lib/fetch/middleware'

export const Route = createFileRoute('/api/v1/private/user')({
  server: {
    middleware: [authRequestMW],
    handlers: {
      GET: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const payload = await fetchAuthedUser({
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
      PUT: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await updateUser(data, {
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
