import { useCallback, useMemo, useState } from "react"

export const useModal = () => {
  const [openModal, setOpenModal] = useState(false)
  const open = useCallback(() => {
    setOpenModal(true)
  }, [])
  const close = useCallback(() => {
    setOpenModal(false)
  }, [])
  const returnVals = useMemo(
    () => ({
      openModal: open,
      closeModal: close,
      isOpen: openModal,
    }),
    [close, open, openModal]
  )

  return returnVals
}
