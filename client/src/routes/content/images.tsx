import { createFileRoute, redirect } from "@tanstack/react-router"
import { Suspense, useState } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import EditMedia from "./-components/EditMedia"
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
import { validateImage } from "@/lib/zod/validations/media"
import useMutateImage from "@/services/images/useMutateImage"
import { Text } from "@/core/components/typography/Text"
import { getUnsafeAuthUser } from "@/lib/session/session.functions"
import { userImagesQueryOpts } from "@/services/images/imageQueries"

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

export const Route = createFileRoute("/content/images")({
  beforeLoad: async () => {
    const auth = await getUnsafeAuthUser()
    if (!auth) {
      throw redirect({ to: "/auth/login" })
    }
    return { auth }
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(userImagesQueryOpts())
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

  const { data: images, error: queryError } = useSuspenseQuery(
    userImagesQueryOpts(),
  )

  const {
    error: mutateError,
    uploadImage,
    deleteImage,
    updateImage,
  } = useMutateImage(auth.user_id, ctx.queryClient)
  const { uploadFn, status: uploadStatus, vars } = uploadImage
  const { updateFn, status: updateStatus } = updateImage
  const { deleteFn, status: deleteStatus } = deleteImage

  const size = "md"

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
            const check = validateImage(file, "file")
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
            {images.length > 0 ?
              images.map((image) => (
                <EditMedia
                  key={image.id}
                  portrait={image.details.is_portrait}
                  media={image}
                  error={mutateError}
                  status={{ update: updateStatus, delete: deleteStatus }}
                  handleUpdate={updateFn}
                  handleDelete={deleteFn}
                  config={image.details.varients[size]}
                />
              ))
            : null}
            {vars && uploadStatus === "success" ?
              <Spinner />
            : null}
          </Suspense>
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
