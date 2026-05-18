import { createFileRoute, redirect } from "@tanstack/react-router"
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import UserMedia from "./-components/UserMedia"
import type { ChangeEvent } from "react"
import type { BaseInputConfig, FileInputOptions } from "@/core/types"
import { TextIconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { Field } from "@/core/components/forms/Field"
import { FileInput } from "@/core/components/forms/FileInput"
import { Form } from "@/core/components/forms/Form"
import { Spinner } from "@/core/components/loading/Spinner"
import { useModal } from "@/core/components/modals/hooks/useModal"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { validateVideo } from "@/lib/zod/validations/media"
import useMutateVideo from "@/services/videos/useMutateVideo"
import { Text } from "@/core/components/typography/Text"
import { getAuthSession } from "@/lib/session/session"
import { userVideosQueryOpts } from "@/services/videos/videoQueries"

const fileOpts: FileInputOptions = {
  key: 0,
  label: "File",
  name: "file",
  type: "file",
  file: "",
  onChange: undefined,
}
const configs: Array<BaseInputConfig> = [
  {
    id: 1,
    name: "title",
    type: "text",
  },
  {
    id: 2,
    name: "description",
    type: "textarea",
    rows: 6,
  },
]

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
  const { isOpen, openModal, closeModal } = useModal()
  const [filename, setFilename] = useState<string | null>(null)
  fileOpts.onChange = (event: ChangeEvent<HTMLInputElement, Element>) => {
    if (event.target.files) {
      setFilename(event.target.files[0].name)
    }
  }
  const ctx = Route.useRouteContext()
  const { auth } = ctx

  const {
    data: videos,
    status: queryStatus,
    error: queryError,
  } = useQuery(userVideosQueryOpts())

  const {
    error: mutateError,
    uploadVideo,
    deleteVideo,
    updateVideo,
  } = useMutateVideo(auth.user_id)
  const { uploadFn, status: uploadStatus, vars } = uploadVideo
  const { updateFn, status: updateStatus } = updateVideo
  const { deleteFn, status: deleteStatus } = deleteVideo

  if (queryStatus === "pending") {
    return (
      <Box
        flow='col'
        justify='center'
        align='center'
      >
        <Spinner size='3xl' />
      </Box>
    )
  }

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
    <>
      <PaperModal
        isOpen={isOpen || uploadStatus === "pending"}
        onClickAway={() => {
          if (uploadStatus === "pending") {
            return
          }
          closeModal()
        }}
      >
        <Form
          action={(formData) => {
            const file = formData.get("file") as File
            const check = validateVideo(file, "file")
            if (!check.ok) {
              console.log(check.errors?.toString())
              return
            }
            if (filename) {
              formData.set("filename", filename)
              uploadFn({ data: formData })
            } else {
              console.error("Missing file...")
              return
            }
          }}
          isLoading={uploadStatus === "pending"}
          config={{ title: "Upload Content" }}
        >
          <FileInput config={fileOpts} />
          {configs.map((config) => (
            <Field
              key={config.id}
              config={config}
            />
          ))}
        </Form>
      </PaperModal>
      <Box flow='col'>
        <Box flow='row'>
          {videos.map((video) =>
            video.previews?.[0].varients["thumbnail"] ?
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
            : null,
          )}
          {vars && uploadStatus === "success" ?
            <Spinner />
          : null}
        </Box>
        <ButtonGroup flow='row'>
          <TextIconButton
            icon='upload'
            varient='primary'
            onClick={() => openModal()}
          >
            Add Content
          </TextIconButton>
        </ButtonGroup>
      </Box>
    </>
  )
}
