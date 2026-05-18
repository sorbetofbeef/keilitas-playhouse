import { ClientOnly } from '@tanstack/react-router'
import { PortalWrapper } from './PortalWrapper'
import type { ReactNode } from 'react'

export const ModalWrapper = (props: { children: ReactNode }) => {
  const { children } = props
  return (
    <ClientOnly>
      <PortalWrapper id='modal'>{children}</PortalWrapper>
    </ClientOnly>
  )
}
