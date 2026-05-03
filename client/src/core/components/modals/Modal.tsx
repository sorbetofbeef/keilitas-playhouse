import { AnimatePresence, motion } from 'motion/react'
import { DimBackground } from './DimBackdrop'
import { ModalWrapper } from './ModalWrapper'
import type { ModalProps } from './Modal.types'
import { setTransition } from '@/core/lib/theme/theme'

export function Modal({
  children,
  onClickAway,
  isOpen,
  transition = 'slideUp',
}: ModalProps) {
  return (
    <ModalWrapper>
      <AnimatePresence>
        {isOpen ?
          <>
            <DimBackground onClick={onClickAway} />
            <motion.dialog
              open={isOpen}
              {...setTransition(transition)}
              className='mx-auto fixed top-20 z-2001 w-fit rounded-2xl flex flex-col items-center justify-center p-0'
            >
              {children}
            </motion.dialog>
          </>
        : null}
      </AnimatePresence>
    </ModalWrapper>
  )
}
