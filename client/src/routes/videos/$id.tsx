import { createFileRoute } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Suspense } from "react"
import { Player } from "@/core/components/video-player/Player"
import { videoQueryOpts } from "@/services/videos/videoQueries"
import { Spinner } from "@/core/components/loading/Spinner"
import { Box } from "@/core/components/containers/Box"
import { Text } from "@/core/components/typography/Text"
import { Section } from "@/core/components/surfaces/Section"

export const Route = createFileRoute("/videos/$id")({
  component: RouteComponent,
  loader: async ({ context, params: { id } }) => {
    const { queryClient } = context
    return await queryClient.ensureQueryData(videoQueryOpts({ id }))
  },
})

function RouteComponent() {
  const videoID = Route.useParams({
    select: ({ id }) => {
      return id
    },
  })

  const { data: video, error } = useSuspenseQuery(
    videoQueryOpts({ id: videoID }),
  )

  if (error) {
    return (
      <Box
        align='center'
        justify='start'
        flow='col'
      >
        <Text
          size='xl'
          varient='error'
          decorations={["bd", "ul"]}
        >
          Error {error.status}:
        </Text>
        <Text>{error.message}</Text>
      </Box>
    )
  }

  const { varients } = video.details
  const src = `https://storage.googleapis.com/keilitas_playhouse/${varients.main.path}`

  return (
    <Suspense
      fallback={
        <Box
          align='center'
          justify='center'
        >
          <Spinner size='3xl' />
        </Box>
      }
    >
      <Section
        header={{
          type: "title",
          text: video.title,
          align: "start",
          size: "lg",
        }}
      >
        <Box
          align='center'
          justify='center'
        >
          <Player src={src} />
        </Box>
      </Section>
    </Suspense>
  )
}
