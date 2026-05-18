import { createFileRoute } from "@tanstack/react-router"
import { authRequestMW } from "@/lib/fetch/middleware"
import {
  createVideo,
  deleteVideo,
  fetchAuthUserVideos,
  updateVideo,
} from "@/services/videos/video.server"

export const Route = createFileRoute("/api/v1/private/images")({
  server: {
    middleware: [authRequestMW],
    handlers: {
      GET: async ({ request }) => {
        const { headers, credentials, cache, keepalive } = request
        const payload = await fetchAuthUserVideos({
          headers,
          withCredentials: credentials === "include",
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
        const payload = await createVideo(data, {
          headers,
          withCredentials: credentials === "include",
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
        const payload = await updateVideo(data, {
          headers,
          withCredentials: credentials === "include",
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
        const payload = await deleteVideo(data, {
          withCredentials: credentials === "include",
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
