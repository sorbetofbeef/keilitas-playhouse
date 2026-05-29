import { useEffect } from "react"
import type { ReactNode } from "react"
import type { APIError } from "@/lib/errors/server-errors"
import { TextButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { SubHeading } from "@/core/components/typography/SubHeading"
import { useModal } from "@/core/components/modals/hooks/useModal"

export const DeleteMedia = (props: {
  error: APIError | null
  status: "idle" | "error" | "success" | "pending"
  media: { id: string; title: string }
  handleDelete: (data: { data: FormData }) => void
  children: (oepnModal: () => void) => ReactNode
}) => {
  const { children, media, error, handleDelete, status } = props

  const { isOpen, closeModal, openModal } = useModal()

  useEffect(() => {
    if (status === "success") {
      closeModal()
    }
  }, [status, closeModal])

  return (
    <>
      <PaperModal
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
            Are you sure you want to delete {media.title}? There's no going
            back...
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
                  data.append("id", media.id)
                  handleDelete({ data })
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
      {children(openModal)}
    </>
  )
}
