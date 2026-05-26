import { createFileRoute } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Suspense } from "react"
import { allVideosQueryOpts } from "@/services/videos/videoQueries"
import { Box } from "@/core/components/containers/Box"
import { Text } from "@/core/components/typography/Text"
import { Spinner } from "@/core/components/loading/Spinner"
import { Section } from "@/core/components/surfaces/Section"
import { Preview } from "@/routes/-components/video/Preview"

export const Route = createFileRoute("/videos/")({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(allVideosQueryOpts())
  },
})

function RouteComponent() {
  const { data: videos, error } = useSuspenseQuery(allVideosQueryOpts())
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

  return (
    <Section
      header={{ type: "title", text: "Videos", align: "start", size: "lg" }}
    >
      <Box
        align='center'
        justify='center'
        flow='col'
      >
        <Box
          align='start'
          justify='start'
          flow='row'
          spacing={{ gapX: 2, gapY: 2 }}
        >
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
            {videos.map((vid) => (
              <Preview
                id={vid.id}
                is_portrait={vid.details.is_portrait}
                title={vid.title}
                config={vid.previews[0].varients.thumbnail}
              />
            ))}
          </Suspense>
        </Box>
      </Box>
    </Section>
  )
}
