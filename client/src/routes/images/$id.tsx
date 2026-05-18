import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ImageSection } from './-components/ImageSection'
import { Box } from '@/core/components/containers/Box'
import { Spinner } from '@/core/components/loading/Spinner'
import { imageQueryOpts } from '@/services/images/imageQueries'

export const Route = createFileRoute('/images/$id')({
  component: RouteComponent,
  loader: async ({ context, params: { id } }) => {
    return await context.queryClient.ensureQueryData(imageQueryOpts({ id }))
  },
})

function RouteComponent() {
  const imageID = Route.useParams({
    select: ({ id }) => {
      return id
    },
  })

  const {
    data: image,
    status,
    error,
  } = useQuery(imageQueryOpts({ id: imageID }))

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
        ERROR {error.status}: {error.message}
      </div>
    )
  }

  return <ImageSection image={image} />
}
