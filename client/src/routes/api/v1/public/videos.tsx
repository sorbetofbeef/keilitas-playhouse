import { createFileRoute } from '@tanstack/react-router'
import { fetchImages } from '@/services/images/image.server'

export const Route = createFileRoute('/api/v1/public/images')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const payload = await fetchImages({
          headers,
          withCredentials: credentials === 'include',
          cache,
          keepAlive: keepalive,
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
