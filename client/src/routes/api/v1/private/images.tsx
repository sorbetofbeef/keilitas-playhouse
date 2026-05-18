import { createFileRoute } from '@tanstack/react-router'
import {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  updateImage,
} from '@/services/images/image.server'
// import { createFetchAPI } from '@/lib/fetch/api.server'
import { authRequestMW } from '@/lib/fetch/middleware'

export const Route = createFileRoute('/api/v1/private/images')({
  server: {
    middleware: [authRequestMW],
    handlers: {
      GET: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const payload = await fetchAuthUserImages({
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
      POST: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await createImage(data, {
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
      PUT: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await updateImage(data, {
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
      DELETE: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const data = await request.formData()
        const payload = await deleteImage(data, {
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
