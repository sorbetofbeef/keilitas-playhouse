import { useId } from "react"
import { IconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Field } from "@/core/components/forms/Field"
import { Form } from "@/core/components/forms/Form"
import type {
  FormButtonConfig,
  FormConfig,
} from "@/core/components/forms/Form.types"
import { useModal } from "@/core/components/modals/hooks/useModal"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { ImageTitleInfoCard } from "@/core/components/surfaces/Card"
import type { BaseInputConfig } from "@/core/types"
import type { APIError } from "@/lib/errors/server-errors"
import type { ImageDetail, ImageModel } from "@/models/image"
import { DeleteImageDialog } from "./DeleteImageDialog"

export default function UserImage(props: {
  image: ImageModel
  config: ImageDetail
  error: APIError | null
  handleUpdate: (formData: FormData) => void
  handleDelete: ({ id }: { id: string }) => void
  status: {
    update: "success" | "idle" | "pending" | "error"
    delete: "success" | "idle" | "pending" | "error"
  }
}) {
  const { config, image, error, status, handleUpdate, handleDelete } = props
  const { isOpen, closeModal, openModal } = useModal()
  const {
    isOpen: isEdit,
    closeModal: closeEdit,
    openModal: openEdit,
  } = useModal()
  const configs: BaseInputConfig[] = [
    {
      id: 1,
      name: "title",
      type: "text",
      defaultValue: image.title,
    },
    {
      id: 2,
      name: "description",
      type: "textarea",
      rows: 6,
      defaultValue: image.description,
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
    title: "Update Image",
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

  if (image.id) {
    return (
      <>
        <DeleteImageDialog
          isOpen={isOpen}
          status={status.delete}
          error={error}
          onAccept={handleDelete}
          closeModal={closeModal}
          image_id={image.id}
        />
        <PaperModal
          isOpen={isEdit}
          onClickAway={closeEdit}
        >
          <Form
            isLoading={status.update === "pending"}
            config={formConfig}
            action={handleUpdate}
          >
            {configs.map((config) => (
              <Field
                key={config.id}
                config={config}
              />
            ))}
          </Form>
        </PaperModal>
        {status.update === "pending" ? (
          <div>Updating...</div>
        ) : (
          <ImageTitleInfoCard
            size='xs'
            key={image.id}
            content={{
              title: image.title,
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
        )}
      </>
    )
  }
}
