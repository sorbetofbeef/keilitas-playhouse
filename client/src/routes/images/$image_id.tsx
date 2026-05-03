import { createFileRoute } from '@tanstack/react-router'
import { ImageSection } from './-components/ImageSection'
import { Box } from '@/core/components/containers/Box'
import { Spinner } from '@/core/components/loading/Spinner'
import { useFetchImageQuery } from '@/services/images/useImageQueries'

export const Route = createFileRoute('/images/$image_id')({
  component: RouteComponent,
})

function RouteComponent() {
  const imageID = Route.useParams({
    select: ({ image_id }) => {
      return image_id
    },
  })

  const { image, status, error } = useFetchImageQuery({ id: imageID })

  if (status === 'pending') {
    return (
      <Box
        align='center'
        flow='col'
      >
        <Spinner size='3xl' />
      </Box>
    )
  }

  if (status === 'error') {
    return (
      <div>
        ERROR {error?.status}: {error?.message}
      </div>
    )
  }

  if (image) {
    return <ImageSection image={image} />
  }
}
