import { createPortal } from 'react-dom'
import { createClientOnlyFn } from '@tanstack/react-start'
import { useRef } from 'react'
import { ClientOnly } from '@tanstack/react-router'
import useMediaQuery from '../hooks/useMediaQuery'
import { ToastContainer } from './notifications/Toast/ToastContainer'
import { useToast } from './notifications/Toast/ToastContext'
import type { ReactNode } from 'react'

const MainContainer = ({
  children,
  id,
}: {
  children: ReactNode
  id: string
}) => {
  const getToastTarget = createClientOnlyFn(() => {
    return document.getElementById('toasts')
  })
  const isMobile = useMediaQuery('(max-width: 768px)')
  const { toasts, removeToast } = useToast()
  const toastTarget = useRef<HTMLElement | null>(getToastTarget())
  return (
    <>
      <ClientOnly>
        {toastTarget.current ?
          createPortal(
            <ToastContainer
              toasts={toasts}
              removeToasts={removeToast}
            />,
            toastTarget.current,
          )
        : null}
      </ClientOnly>
      <main
        id={id}
        style={{
          minHeight: !isMobile ? '96vh' : '94vh',
          top: !isMobile ? '2.0rem' : '3.0rem',
        }}
        className={`relative mx-auto py-20 bg-linear-210 from-surface-from to-surface-to`}
      >
        {children}
      </main>
    </>
  )
}

export default MainContainer
