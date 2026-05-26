import setCardClass from "./hooks/useCardProps"
import type { CardContainerThemeProps } from "./hooks/useCardProps"
import type { CardContainerProps } from "./Card.types"

export function CardContainer(props: Partial<CardContainerProps>) {
  const { children, varient, justify, align, flow, size, spacing, shape } =
    props
  const config: Omit<CardContainerProps, "children" | "type"> = {
    varient,
    justify,
    align,
    flow,
    size,
    spacing,
    shape,
  }
  const className = setCardClass<CardContainerThemeProps>(config)
  return <div className={className}>{children}</div>
}
