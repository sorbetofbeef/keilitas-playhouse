// import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ClientOnly } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export function PortalWrapper({
  children,
  id,
}: {
  children: ReactNode
  id: 'toasts' | 'modal'
}) {
  // const [mounted, setMounted] = useState(false)
  //
  // useEffect(() => {
  //   setMounted(true)
  //   return () => setMounted(false)
  // }, [])
  //
  // if (!mounted) return null
  return (
    <ClientOnly>
      {createPortal(children, document.getElementById(id)!)}
    </ClientOnly>
  )
}
