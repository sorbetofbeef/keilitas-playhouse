import { CardContainer } from "./CardContainer"
import type { ReactNode } from "react"
import type { CardContainerThemeProps } from "./hooks/useCardProps"

export function Card({
  container,
  children,
}: {
  children: ReactNode
  container?: CardContainerThemeProps
}) {
  return <CardContainer {...container}>{children}</CardContainer>
}
