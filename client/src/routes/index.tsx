import { createFileRoute } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"
import type { SectionHeader } from "@/core/components/surfaces/Section.types"
import type { ImageModel } from "@/models/image"
import { Box } from "@/core/components/containers/Box"
import { Jumbotron } from "@/core/components/images/Jumbotron"
import { Spinner } from "@/core/components/loading/Spinner"
import { ImageTitleCard } from "@/core/components/surfaces/Card"
import { Section } from "@/core/components/surfaces/Section"
import { allImagesQueryOpts } from "@/services/images/imageQueries"

export const Route = createFileRoute("/")({
  component: App,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(allImagesQueryOpts())
  },
})

function fillPage(props: {
  featuredPosts: Array<ImageModel> | Array<never>
  newPosts: Array<ImageModel> | Array<never>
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

function App() {
  const { data: images, status, error } = useQuery(allImagesQueryOpts())
  const [featuredSection, newSection] = fillPage({
    featuredPosts: [...(images ?? [])],
    newPosts: [],
  })

  return (
    <Box flow='col'>
      <Jumbotron title="Keilita's Playhouse" />
      <Section
        size='xl'
        varient='outline'
        header={{ ...featuredSection.header }}
      >
        <Box
          justify='between'
          align='center'
          spacing={6}
        >
          {status === "pending" ?
            <Spinner size='3xl' />
          : null}
          {featuredSection.posts.length > 0 && status === "success" ?
            featuredSection.posts.map((image) => (
              <ImageTitleCard
                key={image.id}
                size='sm'
                isLink={true}
                to={`/images/${image.id}`}
                content={{
                  title: image.title,
                  subTitle: image.description,
                  contentConfig: image.details.varients?.md,
                }}
              />
            ))
          : null}
        </Box>
      </Section>
      <Section
        size='xl'
        varient='outline'
        header={{ ...newSection.header }}
      >
        <Box
          justify='between'
          spacing={6}
        ></Box>
      </Section>
    </Box>
  )
}
