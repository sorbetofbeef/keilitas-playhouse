import { AnimatePresence, motion } from "motion/react"
import { DimBackground } from "./DimBackdrop"
import { ModalWrapper } from "./ModalWrapper"
import type { ModalProps } from "./Modal.types"
import { setTransition } from "@/core/lib/theme/theme"
import { setProps } from "@/core/lib/theme/theme"

export function Modal({
  children,
  onClickAway,
  isOpen,
  transition = "slideUp",
}: ModalProps) {
  const { sx, cx } = setProps({
    spacing: { mX: "auto", pX: 0, pY: 0 },
    position: "fixed",
    placement: { top: 20 },
    zIndex: "z-2100",
    align: "center",
    justify: "center",
    shape: "rounded",
  })
  return (
    <ModalWrapper>
      <AnimatePresence>
        {isOpen ?
          <>
            <DimBackground onClick={onClickAway} />
            <motion.dialog
              style={sx}
              open={isOpen}
              {...setTransition(transition)}
              className={`w-fit flex flex-col ${cx}`}
            >
              {children}
            </motion.dialog>
          </>
        : null}
      </AnimatePresence>
    </ModalWrapper>
  )
}
