import { createPortal } from 'react-dom'
import { createClientOnlyFn } from '@tanstack/react-start'
import { useRef } from 'react'
import { ClientOnly } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const ModalWrapper = (props: { children: ReactNode }) => {
  const getModalDiv = createClientOnlyFn(() => {
    return document.getElementById('modal')
  })

  const { children } = props
  const modalRoot = useRef(getModalDiv())
  if (modalRoot.current) {
    return (
      <ClientOnly>
        {createPortal(<>{children}</>, modalRoot.current)}
      </ClientOnly>
    )
  }
}
