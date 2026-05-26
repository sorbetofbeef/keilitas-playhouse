import { UploadVideoModal } from "./UploadVideoModal"
import type { ReactNode } from "react"
import { TextIconButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { useModal } from "@/core/components/modals/hooks/useModal"

export function UploadVideoWrapper({
  children,
  uploadStatus,
  uploadFn,
}: {
  children: ReactNode
  uploadFn: ({ data }: { data: FormData }) => void
  uploadStatus: "pending" | "error" | "success" | "idle"
}) {
  const { openModal, closeModal, isOpen } = useModal()
  return (
    <>
      <UploadVideoModal
        uploadFn={uploadFn}
        isOpen={isOpen}
        uploadStatus={uploadStatus}
        closeModal={closeModal}
      />
      <Box flow='col'>
        <Box flow='row'>{children}</Box>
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
