import setCardClass from "./hooks/useCardProps"
import type { CardSlotThemeProps } from "./hooks/useCardProps"
import type { CardSlotProps } from "./Card.types"

const defaultHeaderProps: Omit<Required<CardSlotProps>, "children" | "type"> = {
  align: "start",
  justify: "between",
  flow: "row",
  spacing: 2,
}

const defaultFooterProps: Omit<Required<CardSlotProps>, "children" | "type"> = {
  align: "center",
  justify: "end",
  flow: "row",
  spacing: 2,
}

const defaultContentProps: Omit<
  Required<CardSlotProps>,
  "children" | "type"
> = {
  align: "center",
  justify: "evenly",
  flow: "col",
  spacing: 0,
}
function Content(props: Partial<Omit<CardSlotProps, "type">>) {
  const { children, justify, align, flow, spacing } = props

  const config = {
    justify: justify ?? defaultContentProps.justify,
    align: align ?? defaultContentProps.align,
    flow: flow ?? defaultContentProps.flow,
    spacing: spacing ?? defaultContentProps.spacing,
  }
  const className = setCardClass<CardSlotThemeProps>(config)

  return <div className={className}>{children}</div>
}

function Footer(props: Partial<Omit<CardSlotProps, "type">>) {
  const { children, justify, align, flow, spacing } = props

  const config = {
    justify: justify ?? defaultFooterProps.justify,
    align: align ?? defaultFooterProps.align,
    flow: flow ?? defaultFooterProps.flow,
    spacing: spacing ?? defaultFooterProps.spacing,
  }
  const className = setCardClass<CardSlotThemeProps>(config)

  return <footer className={className}>{children}</footer>
}

function Header(props: Partial<Omit<CardSlotProps, "type">>) {
  const { children, justify, align, flow, spacing } = props

  const config = {
    justify: justify ?? defaultHeaderProps.justify,
    align: align ?? defaultHeaderProps.align,
    flow: flow ?? defaultHeaderProps.flow,
    spacing: spacing ?? defaultHeaderProps.spacing,
  }
  const className = setCardClass<CardSlotThemeProps>(config)

  return <header className={className}>{children}</header>
}

export function CardSlot(props: CardSlotProps) {
  const type = props.type
  switch (type) {
    case "header":
      return <Header {...props} />
    case "content":
      return <Content {...props} />
    case "footer":
      return <Footer {...props} />
  }
}
