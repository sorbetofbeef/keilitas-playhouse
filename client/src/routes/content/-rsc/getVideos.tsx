import { createServerFn } from "@tanstack/react-start"
import { createCompositeComponent } from "@tanstack/react-start/rsc"
import type { ReactNode } from "react"
import type { VideoModel } from "@/models/video"
import { Box } from "@/core/components/containers/Box"
import { fetchAllUserVideosRequest } from "@/services/videos/videos.functions"

export const getVideos = createServerFn().handler(async () => {
  const videos = await fetchAllUserVideosRequest()
  let v: Array<{
    id: string
    title: string
    description: string
    preview: {
      filename: string
      is_portrait: boolean
      varient: {
        thumbnail: { alt: string; path: string; res: [number, number] }
      }
    }
  }> = []
  for (const vid of videos) {
    v = [
      ...v,
      {
        id: vid.id,
        title: vid.title,
        description: vid.description,
        preview: {
          filename: vid.previews[0].filename,
          is_portrait: vid.previews[0].is_portrait,
          varient: {
            thumbnail: {
              alt: vid.previews[0].varients.thumbnail.alt,
              path: vid.previews[0].varients.thumbnail.path,
              res: vid.previews[0].varients.thumbnail.res,
            },
          },
        },
      },
    ]
  }

  const src = await createCompositeComponent(
    (props: {
      renderVideo?: (data: {
        video: {
          id: string
          title: string
          description: string
          preview: {
            filename: string
            is_portrait: boolean
            varient: {
              thumbnail: { alt: string; path: string; res: [number, number] }
            }
          }
        }
      }) => ReactNode
      renderVideos?: (data: {
        videos: Array<{
          id: string
          title: string
          description: string
          preview: {
            filename: string
            is_portrait: boolean
            varient: {
              thumbnail: { alt: string; path: string; res: [number, number] }
            }
          }
        }>
      }) => ReactNode
    }) => (
      <Box flow='row'>{v.map((video) => props.renderVideo?.({ video }))}</Box>
    ),
  )
  return src
})
