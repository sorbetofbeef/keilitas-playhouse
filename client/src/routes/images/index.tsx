import { createFileRoute } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Suspense } from "react"
import { ImageCard } from "./-components/images/ImageCard/ImageCard"
import { Images } from "./-components/images/Images"
import { allImagesQueryOpts } from "@/services/images/imageQueries"
import { Box } from "@/core/components/containers/Box"
import { Spinner } from "@/core/components/loading/Spinner"

export const Route = createFileRoute("/images/")({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(allImagesQueryOpts())
  },
})

function RouteComponent() {
  const { data: images } = useSuspenseQuery(allImagesQueryOpts())

  return (
    <Suspense
      fallback={
        <Box
          flow='col'
          justify='center'
          align='center'
        >
          <Spinner size='3xl' />
        </Box>
      }
    >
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
    </Suspense>
  )
}
