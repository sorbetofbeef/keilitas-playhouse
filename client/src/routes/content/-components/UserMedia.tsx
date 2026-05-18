import { useId } from "react"
import { DeleteMediaDialog } from "./DeleteMediaDialog"
import type {
  FormButtonConfig,
  FormConfig,
} from "@/core/components/forms/Form.types"
import type { BaseInputConfig } from "@/core/types"
import type { APIError } from "@/lib/errors/server-errors"
import type { VideoModel } from "@/models/video"
import type { VariantDetail } from "@/models/processor"
import type { ImageModel } from "@/models/image"
import { IconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Field } from "@/core/components/forms/Field"
import { Form } from "@/core/components/forms/Form"
import { useModal } from "@/core/components/modals/hooks/useModal"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { ImageTitleInfoCard } from "@/core/components/surfaces/Card"

export default function UserMedia(props: {
  media: VideoModel | ImageModel
  config: VariantDetail
  portrait: boolean
  error: APIError | null
  handleUpdate: (data: { data: FormData }) => void
  handleDelete: (data: { data: FormData }) => void
  status: {
    update: "success" | "idle" | "pending" | "error"
    delete: "success" | "idle" | "pending" | "error"
  }
}) {
  const { config, portrait, media, error, status, handleUpdate, handleDelete } =
    props
  const { isOpen, closeModal, openModal } = useModal()
  const {
    isOpen: isEdit,
    closeModal: closeEdit,
    openModal: openEdit,
  } = useModal()
  const configs: Array<BaseInputConfig> = [
    {
      id: 1,
      name: "title",
      type: "text",
      defaultValue: media.title,
    },
    {
      id: 2,
      name: "description",
      type: "textarea",
      rows: 6,
      defaultValue: media.description,
    },
  ]

  const formID = useId()
  const submitButton: FormButtonConfig = {
    text: "Update",
    loadingText: "Updating...",
    varient: "outline",
    size: "md",
  }

  const cancelButton: FormButtonConfig = {
    text: "Cancel",
    varient: "error",
    size: "md",
  }

  const formConfig: FormConfig = {
    title: "Update Media",
    formID: formID,
    titleSize: "md",
    buttonConfig: {
      reset: cancelButton,
      submit: submitButton,
    },
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  if (media.id) {
    return (
      <>
        <DeleteMediaDialog
          isOpen={isOpen}
          status={status.delete}
          error={error}
          onAccept={handleDelete}
          closeModal={closeModal}
          id={media.id}
        />
        <PaperModal
          isOpen={isEdit}
          onClickAway={closeEdit}
        >
          <Form
            isLoading={status.update === "pending"}
            config={formConfig}
            action={(data) => handleUpdate({ data })}
          >
            {configs.map((c) => (
              <Field
                key={c.id}
                config={c}
              />
            ))}
          </Form>
        </PaperModal>
        {status.update === "pending" ?
          <div>Updating...</div>
        : <ImageTitleInfoCard
            size='xs'
            key={media.id}
            content={{
              title: media.title,
              subTitle: undefined,
              contentConfig: config,
            }}
          >
            <ButtonGroup flow='row'>
              <IconButton
                icon='edit'
                size='sm'
                varient='outline'
                onClick={openEdit}
              />
              <IconButton
                icon='delete'
                size='sm'
                varient='error'
                onClick={openModal}
              />
            </ButtonGroup>
          </ImageTitleInfoCard>
        }
      </>
    )
  }
}
