import { createFileRoute } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { Suspense } from "react"
import { ImageSection } from "./-components/ImageSection"
import { Box } from "@/core/components/containers/Box"
import { Spinner } from "@/core/components/loading/Spinner"
import { imageQueryOpts } from "@/services/images/imageQueries"

export const Route = createFileRoute("/images/$id")({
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
  } = useSuspenseQuery(imageQueryOpts({ id: imageID }))

  if (status === "error") {
    return (
      <div>
        ERROR {error.status}: {error.message}
      </div>
    )
  }

  return (
    <Suspense
      fallback={
        <Box
          align='center'
          flow='col'
        >
          <Spinner size='3xl' />
        </Box>
      }
    >
      <ImageSection image={image} />
    </Suspense>
  )
}
