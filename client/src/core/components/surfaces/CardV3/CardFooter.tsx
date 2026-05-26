import { CardSlot } from "./CardSlot"
import type { ReactNode } from "react"
import type { CardSlotThemeProps } from "./hooks/useCardProps"

export function CardFooter(props: {
  children: ReactNode
  theme?: CardSlotThemeProps
}) {
  const { children, theme } = props
  return (
    <CardSlot
      type='footer'
      {...theme}
    >
      {children}
    </CardSlot>
  )
}
