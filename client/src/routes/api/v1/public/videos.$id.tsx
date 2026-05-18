import { createFileRoute } from '@tanstack/react-router'
import { fetchImage } from '@/services/images/image.server'

export const Route = createFileRoute('/api/v1/public/images/$id')({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const { id } = params
        const { headers, credentials, cache, keepalive } = request
        const payload = await fetchImage({
          pathValues: [id],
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
