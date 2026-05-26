import type { CardContainerProps, CardSlotProps } from "../Card.types"
import type {
  Align,
  BaseSizes,
  BaseVarients,
  ExtendedVarients,
  Flow,
  Justify,
  Shapes,
  SpacingValue,
} from "@/core/types"

interface CardSlotTheme {
  base: string
  spacing: string
  flow: string
  align: string
  justify: string
}

interface CardContainerTheme extends CardSlotTheme {
  size: string
  colorScheme: string
  shadows: string
  border: string
  shape: string
}

const extendedColorScheme: Record<ExtendedVarients, string> = {
  error: "from-surface-from to-on-error",
  success: "from-surface-from to-on-success",
}

const extendedShadows: Record<ExtendedVarients, string> = {
  error: "shadow-md shadow-error-dark/70",
  success: "shadow-md shadow-success-dark/70",
}

const extendedBorders: Record<ExtendedVarients, string> = {
  error: "border-0",
  success: "border-0",
}

const containerBase = "flex bg-linear-to-r"
const slotBase = "flex"

const alignment: Record<Align, string> = {
  center: "items-center",
  start: "items-start",
  stretch: "items-stretch",
  end: "items-end",
}

const justification: Record<Justify, string> = {
  center: "justify-center",
  start: "justify-start",
  between: "justify-between",
  evenly: "justify-evenly",
  end: "justify-end",
}

const sizes: Record<BaseSizes, string> = {
  lg: "w-full max-h-240 flex-initial sm:flex-1 sm:basis-1/2 xl:basis-xl",
  md: "w-full max-h-160 flex-initial sm:flex-1 sm:basis-1/3 xl:basis-md",
  sm: "w-1/2 max-h-80 flex-initial sm:flex-1 sm:basis-1/4 xl:basis-xs",
}

const flows: Record<Flow, string> = {
  col: "flex-col",
  row: "flex-col sm:flex-row sm:flex-wrap",
}

const colorScheme: Record<BaseVarients, string> = {
  outline: "from-surface-from to-surface-to",
  primary: "from-surface-from to-on-primary",
  secondary: "from-surface-from to-on-secondary",
}

const shadows: Record<BaseVarients, string> = {
  outline: "shadows-none",
  primary: "shadows-md shadow-surface-dark/70",
  secondary: "shadows-md shadows-secondary/70",
}

const borders: Record<BaseVarients, string> = {
  outline: "border-surface border-2",
  primary: "border-0",
  secondary: "border-0",
}

const shapes: Record<Shapes, string> = {
  circle: "rounded-full",
  none: "rounded-none",
  rounded: "rounded-2xl",
  square: "rounded-md",
}

const slotSpacing: Record<SpacingValue, string> = {
  "0": "gap-0",
  "2": "gap-x-0.5 gap-y-1",
  "4": "gap-x-1 gap-y-2",
  "6": "gap-x-1.5 gap-x-3",
  "8": "gap-x-2 gap-x-4",
  "10": "gap-x-2.5 gap-x-5",
}

const containerSpacing: Record<SpacingValue, string> = {
  "0": "py-0 px-0",
  "2": "py-1 px-1.5",
  "4": "py-2 px-3",
  "6": "py-3 px-4.5",
  "8": "py-4 px-6",
  "10": "py-5 px-7.5",
}

const defaultSlotProps: Omit<Required<CardSlotProps>, "type" | "children"> = {
  spacing: 2,
  flow: "col",
  justify: "center",
  align: "center",
}

const defaultContainerProps: Omit<
  Required<CardContainerProps>,
  "type" | "children"
> = {
  size: "sm",
  varient: "primary",
  shape: "square",
  spacing: 0,
  flow: "col",
  justify: "center",
  align: "center",
  eVarient: "success",
}

export type CardContainerThemeProps = Omit<
  CardContainerProps,
  "children" | "type"
>
export type CardSlotThemeProps = Omit<CardSlotProps, "children" | "type">

export type CardThemeProps = CardContainerThemeProps | CardSlotThemeProps

export default function setCardClass<T extends CardThemeProps>(config: T) {
  let classes: Array<string>
  if ("size" in config) {
    const props: CardContainerThemeProps = config
    const containerClasses: CardContainerTheme = {
      base: containerBase,
      flow: flows[props.flow ?? defaultContainerProps.flow],
      spacing: containerSpacing[props.spacing ?? defaultContainerProps.spacing],
      justify: justification[props.justify ?? defaultContainerProps.justify],
      align: alignment[props.align ?? defaultContainerProps.align],
      shape: shapes[props.shape ?? defaultContainerProps.shape],
      size: sizes[props.size ?? defaultContainerProps.size],
      border:
        props.eVarient ?
          extendedBorders[props.eVarient ?? defaultContainerProps.eVarient]
        : borders[props.varient ?? defaultContainerProps.varient],
      colorScheme:
        props.eVarient ?
          extendedColorScheme[props.eVarient ?? defaultContainerProps.eVarient]
        : colorScheme[props.varient ?? defaultContainerProps.varient],
      shadows:
        props.eVarient ?
          extendedShadows[props.eVarient ?? defaultContainerProps.eVarient]
        : shadows[props.varient ?? defaultContainerProps.varient],
    }
    classes = Object.values(containerClasses)
  } else {
    const slotClasses = {
      base: slotBase,
      flow: flows[config.flow ?? defaultSlotProps.flow],
      spacing: slotSpacing[config.spacing ?? defaultSlotProps.spacing],
      justify: justification[config.justify ?? defaultSlotProps.justify],
      align: alignment[config.align ?? defaultSlotProps.align],
    }
    classes = Object.values(slotClasses)
  }
  return classes.join(" ")
}
