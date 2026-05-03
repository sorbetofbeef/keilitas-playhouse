import { createFileRoute } from '@tanstack/react-router'
import type { SectionHeader } from '@/core/components/surfaces/Section.types'
import type { ImageModel } from '@/models/image'
import { Box } from '@/core/components/containers/Box'
import { Jumbotron } from '@/core/components/images/Jumbotron'
import { Spinner } from '@/core/components/loading/Spinner'
import { ImageTitleCard } from '@/core/components/surfaces/Card'
import { Section } from '@/core/components/surfaces/Section'
import { useFetchAllImagesQuery } from '@/services/images/useImageQueries'

export const Route = createFileRoute('/')({
  component: App,
})

function fillPage(props: {
  featuredPosts: Array<ImageModel> | Array<never>
  newPosts: Array<ImageModel> | Array<never>
}) {
  const { featuredPosts, newPosts } = props

  const featuredHeader: SectionHeader = {
    text: 'Featured Content',
    align: 'start',
    size: 'md',
    type: 'banner',
  }

  const newHeader: SectionHeader = {
    text: 'New Content',
    align: 'start',
    size: 'md',
    type: 'banner',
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
  const { images, status, error } = useFetchAllImagesQuery()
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
          {status === 'pending' ?
            <Spinner size='3xl' />
          : null}
          {featuredSection.posts.length > 0 && status === 'success' ?
            featuredSection.posts.map((image) => (
              <ImageTitleCard
                key={image.id}
                size='sm'
                isLink={true}
                to={`/images/${image.id}`}
                content={{
                  title: image.title,
                  subTitle: image.description,
                  contentConfig: image.config.config?.md,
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
