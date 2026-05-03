import type { ReactNode, SyntheticEvent } from "react"
import type { Transitions } from "../../types"

interface ModalProps {
  onClickAway: (e: SyntheticEvent<Element, Event>) => void
  transition: Transitions
  isOpen: boolean
  children: ReactNode
}

export type { ModalProps }
