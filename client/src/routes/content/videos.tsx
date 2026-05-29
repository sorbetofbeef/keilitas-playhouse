import { createFileRoute, redirect } from "@tanstack/react-router"
import { CompositeComponent } from "@tanstack/react-start/rsc"
import { useSuspenseQuery } from "@tanstack/react-query"
import { getVideos } from "./-rsc/getVideos"
import { MediaCard } from "./-components/MediaCard"
import { UploadMedia } from "./-components/UploadMedia"
import useMutateVideo from "@/services/videos/useMutateVideo"
import { Text } from "@/core/components/typography/Text"
import { getUnsafeAuthUser } from "@/lib/session/session.functions"
import { IconButton, TextIconButton } from "@/core/components/buttons/Button"
import { Box } from "@/core/components/containers/Box"
import { userVideosQueryOpts } from "@/services/videos/videoQueries"

export const Route = createFileRoute("/content/videos")({
  beforeLoad: async () => {
    const auth = await getUnsafeAuthUser()
    if (!auth) {
      throw redirect({ to: "/auth/login" })
    }
    return { auth }
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(userVideosQueryOpts())
  },
  component: RouteComponent,
})

function RouteComponent() {
  const ctx = Route.useRouteContext()
  const { auth, queryClient } = ctx

  const { data } = useSuspenseQuery(userVideosQueryOpts())

  const handleRefresh = () => {
    queryClient.refetchQueries({ queryKey: ["private", "videos"] })
  }

  // const { data: videos, error: queryError } = useSuspenseQuery(
  //   userVideosQueryOpts(),
  // )

  const {
    error: mutateError,
    uploadVideo,
    deleteVideo,
    updateVideo,
  } = useMutateVideo(auth.user_id, ctx.queryClient)
  const { uploadFn, status: uploadStatus, vars } = uploadVideo
  // const { updateFn, status: updateStatus } = updateVideo
  // const { deleteFn, status: deleteStatus } = deleteVideo

  // if (queryError) {
  //   return (
  //     <div>
  //       Error {queryError.status}: {mutateError?.message}
  //     </div>
  //   )
  // }

  if (mutateError && uploadStatus === "error") {
    return (
      <div>
        <Text align='center'>
          Upload Error {mutateError.status}: {mutateError.message}
        </Text>
      </div>
    )
  }

  return (
    <>
      <CompositeComponent
        src={data}
        renderVideo={({ video }) => (
          <MediaCard
            key={video.id}
            media={{
              id: video.id,
              title: video.title,
              description: video.description,
            }}
            config={video.preview.varient.thumbnail}
          ></MediaCard>
        )}
      />
      <Box
        justify='center'
        align='center'
        flow='col'
      >
        <UploadMedia
          status={uploadStatus}
          handleUpload={uploadFn}
        >
          {(openModal) => (
            <TextIconButton
              icon='upload'
              varient='primary'
              onClick={() => openModal()}
            >
              Add Content
            </TextIconButton>
          )}
        </UploadMedia>
      </Box>
    </>
  )
}
