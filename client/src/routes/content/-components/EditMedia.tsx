import { useEffect, useId } from "react"
import type { ReactNode } from "react"
import type {
  FormButtonConfig,
  FormConfig,
} from "@/core/components/forms/Form.types"
import type { BaseInputConfig } from "@/core/types"
import type { APIError } from "@/lib/errors/server-errors"
import { Field } from "@/core/components/forms/Field"
import { Form } from "@/core/components/forms/Form"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { useModal } from "@/core/components/modals/hooks/useModal"

export default function EditMedia(props: {
  error: APIError | null
  status: "idle" | "error" | "success" | "pending"
  media: { id: string; title: string; description: string }
  handleUpdate: (data: { data: FormData }) => void
  children: (oepnModal: () => void) => ReactNode
}) {
  const { children, media, error, status, handleUpdate } = props

  const { openModal, closeModal, isOpen } = useModal()

  useEffect(() => {
    if (status === "success") {
      closeModal()
    }
  }, [status, closeModal])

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
    varient: "brand",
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
        <PaperModal
          isOpen={isOpen}
          onClickAway={closeModal}
        >
          <Form
            isLoading={status === "pending"}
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
        {children(openModal)}
      </>
    )
  }
}
