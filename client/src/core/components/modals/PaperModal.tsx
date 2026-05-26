import { Paper } from "../surfaces/Paper"
import { Modal } from "./Modal"
import type { BaseComponentProps, Sizes } from "../../types"
import type { ModalProps } from "./Modal.types"

interface PaperModalProps extends ModalProps, Omit<BaseComponentProps, "size"> {
  size: Sizes | "fit"
}

export const PaperModal = ({
  onClickAway,
  size = "fit",
  isOpen = false,
  transition = "slideUp",
  children,
}: Partial<PaperModalProps>) => {
  const modalInit = {
    onClickAway: onClickAway ?? (() => {}),
    isOpen: isOpen,
    transition: transition,
  }

  return (
    <Modal {...modalInit}>
      <Paper
        size={size}
        varient='primary'
      >
        {children}
      </Paper>
    </Modal>
  )
}
