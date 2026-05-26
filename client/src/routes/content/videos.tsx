import { createFileRoute, redirect } from "@tanstack/react-router"
import { Suspense } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import UserMedia from "./-components/UserMedia"
import { UploadVideoWrapper } from "./-components/UploadVideoWrapper"
import { Spinner } from "@/core/components/loading/Spinner"
import useMutateVideo from "@/services/videos/useMutateVideo"
import { Text } from "@/core/components/typography/Text"
import { getAuthSession } from "@/lib/session/session"
import { userVideosQueryOpts } from "@/services/videos/videoQueries"
import { Box } from "@/core/components/containers/Box"

export const Route = createFileRoute("/content/videos")({
  beforeLoad: async () => {
    const auth = await getAuthSession()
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
  const { auth } = ctx

  const { data: videos, error: queryError } = useSuspenseQuery(
    userVideosQueryOpts(),
  )

  const {
    error: mutateError,
    uploadVideo,
    deleteVideo,
    updateVideo,
  } = useMutateVideo(auth.user_id)
  const { uploadFn, status: uploadStatus, vars } = uploadVideo
  const { updateFn, status: updateStatus } = updateVideo
  const { deleteFn, status: deleteStatus } = deleteVideo

  if (queryError) {
    return (
      <div>
        Error {queryError.status}: {mutateError?.message}
      </div>
    )
  }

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
    <UploadVideoWrapper
      uploadStatus={uploadStatus}
      uploadFn={uploadFn}
    >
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
        {videos.length > 0 ?
          videos.map((video) => (
            <UserMedia
              key={video.id}
              media={video}
              error={mutateError}
              status={{ update: updateStatus, delete: deleteStatus }}
              portrait={video.previews[0].is_portrait}
              handleUpdate={updateFn}
              handleDelete={deleteFn}
              config={video.previews[0].varients["thumbnail"]}
            />
          ))
        : null}
        {vars && uploadStatus === "success" ?
          <Spinner />
        : null}
      </Suspense>
    </UploadVideoWrapper>
  )
}
