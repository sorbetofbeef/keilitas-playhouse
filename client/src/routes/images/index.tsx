import { createFileRoute } from '@tanstack/react-router'
import { ImageCard } from './-components/images/ImageCard/ImageCard'
import { Images } from './-components/images/Images'
import { useFetchAllImagesQuery } from '@/services/images/useImageQueries'

export const Route = createFileRoute('/images/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { images } = useFetchAllImagesQuery()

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
