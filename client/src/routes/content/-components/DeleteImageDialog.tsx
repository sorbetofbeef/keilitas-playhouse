import { useEffect } from "react"
import { TextButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { SubHeading } from "@/core/components/typography/SubHeading"
import type { APIError } from "@/lib/errors/server-errors"

export const DeleteImageDialog = (props: {
  isOpen: boolean
  onAccept: ({ id }: { id: string }) => void
  status: "pending" | "success" | "idle" | "error"
  error: APIError | null
  closeModal: () => void
  image_id: string
}) => {
  const { isOpen, closeModal, image_id, error, onAccept, status } = props

  useEffect(() => {
    if (status === "success") {
      closeModal()
    }
  }, [status, closeModal])

  return (
    <PaperModal
      size='xs'
      isOpen={isOpen}
      onClickAway={closeModal}
    >
      <Box
        flow='col'
        spacing={8}
      >
        <SubHeading
          size='lg'
          decoration={["bd"]}
        >
          Are you sure?
        </SubHeading>
        <Box
          flow='col'
          spacing={8}
        >
          <ButtonGroup flow='row'>
            <TextButton
              varient='success'
              size='sm'
              onClick={() => {
                onAccept({ id: image_id })
              }}
              isDisabled={status === "pending"}
            >
              {status === "pending" ? "Deleting..." : "Delete"}
            </TextButton>
            <TextButton
              varient='error'
              size='sm'
              onClick={closeModal}
            >
              Cancel
            </TextButton>
          </ButtonGroup>
        </Box>
        {status === "error" && error ? (
          <p>
            Delete Error {error.status}: {error.message}
          </p>
        ) : null}
      </Box>
    </PaperModal>
  )
}
