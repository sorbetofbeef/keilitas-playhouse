import { createFileRoute } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Suspense } from "react"
import { Preview } from "./-components/video/Preview"
import type { SectionHeader } from "@/core/components/surfaces/Section.types"
import type { VideoModel } from "@/models/video"
import { Box } from "@/core/components/containers/Box"
import { Jumbotron } from "@/core/components/images/Jumbotron"
import { Spinner } from "@/core/components/loading/Spinner"
import { Section } from "@/core/components/surfaces/Section"
import { allVideosQueryOpts } from "@/services/videos/videoQueries"

// const getCard = createServerFn({ method: "GET" }).handler(async () => {
//   const src = await createCompositeComponent(
//     ({ children }: { children?: ReactNode }) => (
//       <div>
//         <h2>Server Rendered Header</h2>
//         <div>{children}</div>
//       </div>
//     ),
//   )
//
//   return src
// })

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    return await context.queryClient.ensureQueryData(allVideosQueryOpts())
  },
  component: Home,
})

function fillPage(props: {
  featuredPosts: Array<VideoModel>
  newPosts: Array<VideoModel>
}) {
  const { featuredPosts, newPosts } = props

  const featuredHeader: SectionHeader = {
    text: "Featured Content",
    align: "start",
    size: "md",
    type: "banner",
  }

  const newHeader: SectionHeader = {
    text: "New Content",
    align: "start",
    size: "md",
    type: "banner",
  }

  const featuredSection = {
    header: featuredHeader,
    posts: featuredPosts,
  }

  const newSection = {
    header: newHeader,
    posts: newPosts,
  }

  const pageData = [featuredSection, newSection]
  return pageData
}

function Home() {
  const { data: videos, status, error } = useSuspenseQuery(allVideosQueryOpts())
  const [featuredSection, newSection] = fillPage({
    featuredPosts: [...videos],
    newPosts: [],
  })

  return (
    <Box flow='col'>
      <Jumbotron title="Keilita's Playhouse" />
      <Section
        size='xl'
        varient='primary'
        header={{ ...featuredSection.header }}
      >
        <Box justify='center'></Box>
        <Box
          justify='between'
          align='center'
          spacing={{ gapX: 6, gapY: 6 }}
        >
          <Suspense fallback={<Spinner size='3xl' />}>
            {featuredSection.posts.length > 0 && status === "success" ?
              featuredSection.posts.map((video) => (
                <Preview
                  is_portrait={video.details.is_portrait}
                  key={video.id}
                  title={video.title}
                  id={video.id}
                  config={video.previews[0].varients.thumbnail}
                />
              ))
            : null}
          </Suspense>
        </Box>
      </Section>
      <Section
        size='xl'
        varient='primary'
        header={{ ...newSection.header }}
      >
        <Box
          justify='between'
          spacing={{ gapX: 6, gapY: 6 }}
        ></Box>
      </Section>
    </Box>
  )
}
