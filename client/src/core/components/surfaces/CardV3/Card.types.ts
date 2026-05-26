import type { ReactNode } from "react"
import type {
  Align,
  BaseSizes,
  BaseVarients,
  ExtendedVarients,
  Flow,
  HeadingTags,
  Justify,
  Shapes,
  SpacingValue,
} from "@/core/types"

interface CardSlotProps {
  align?: Align
  justify?: Justify
  spacing?: SpacingValue
  flow?: Flow
  children: ReactNode
  type: "header" | "content" | "footer"
}

interface CardHeaderProps extends CardSlotProps {
  tag: HeadingTags
}

interface CardContainerProps extends CardSlotProps {
  size?: BaseSizes
  varient?: BaseVarients
  shape?: Shapes
  eVarient?: ExtendedVarients
}

interface CardProps {
  container: Omit<CardContainerProps, "children">
  children: ReactNode
}

export type { CardProps, CardHeaderProps, CardSlotProps, CardContainerProps }
