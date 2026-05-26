import { CardSlot } from "./CardSlot"
import type { ReactNode } from "react"
import type { CardSlotThemeProps } from "./hooks/useCardProps"

export function CardContent(props: {
  children: ReactNode
  theme?: CardSlotThemeProps
}) {
  const { children, theme } = props
  return (
    <CardSlot
      type='content'
      {...theme}
    >
      {children}
    </CardSlot>
  )
}
