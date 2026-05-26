import { useEffect } from "react"
import type { APIError } from "@/lib/errors/server-errors"
import { TextButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { SubHeading } from "@/core/components/typography/SubHeading"

export const DeleteMediaDialog = (props: {
  isOpen: boolean
  onAccept: (data: { data: FormData }) => void
  status: "pending" | "success" | "idle" | "error"
  error: APIError | null
  closeModal: () => void
  id: string
}) => {
  const { isOpen, closeModal, id, error, onAccept, status } = props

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
        spacing={{ gapX: 8, gapY: 8 }}
      >
        <SubHeading
          size='lg'
          decorations={["bd"]}
        >
          Are you sure?
        </SubHeading>
        <Box
          flow='col'
          spacing={{ gapX: 8, gapY: 8 }}
        >
          <ButtonGroup flow='row'>
            <TextButton
              varient='success'
              size='sm'
              onClick={() => {
                const data = new FormData()
                data.append("id", id)
                onAccept({ data })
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
        {status === "error" && error ?
          <p>
            Delete Error {error.status}: {error.message}
          </p>
        : null}
      </Box>
    </PaperModal>
  )
}
