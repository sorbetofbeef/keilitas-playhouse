import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ImageCard } from './-components/images/ImageCard/ImageCard'
import { Images } from './-components/images/Images'
import { allImagesQueryOpts } from '@/services/images/imageQueries'

export const Route = createFileRoute('/images/')({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(allImagesQueryOpts())
  },
})

function RouteComponent() {
  const { status, data: images } = useQuery(allImagesQueryOpts())

  if (status !== 'pending') {
    if (images) {
      return (
        <Images>
          {images.map((image) =>
            image.id ?
              <ImageCard
                key={image.id}
                image={image}
              />
            : null,
          )}
        </Images>
      )
    }
  }
}
