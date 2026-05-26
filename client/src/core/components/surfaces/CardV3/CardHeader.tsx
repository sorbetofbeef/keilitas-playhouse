import { CardSlot } from "./CardSlot"
import type { ReactNode } from "react"
import type { CardSlotThemeProps } from "./hooks/useCardProps"

export function CardHeader(props: {
  children: ReactNode
  theme?: CardSlotThemeProps
}) {
  const { children, theme } = props
  return (
    <CardSlot
      type='header'
      {...theme}
    >
      {children}
    </CardSlot>
  )
}
