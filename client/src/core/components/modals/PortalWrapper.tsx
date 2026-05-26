// import { useEffect, useState } from 'react'
import { createPortal } from "react-dom"
import { ClientOnly } from "@tanstack/react-router"
import type { ReactNode } from "react"

export function PortalWrapper({
  children,
  id,
}: {
  children: ReactNode
  id: "toasts" | "modal"
}) {
  return (
    <ClientOnly>
      {createPortal(children, document.getElementById(id)!)}
    </ClientOnly>
  )
}
