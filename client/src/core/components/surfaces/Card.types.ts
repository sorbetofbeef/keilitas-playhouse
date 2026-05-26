import type { BaseComponentProps } from "../../types"
import type { VariantDetail } from "@/models/processor"

// BaseComponentProps
// sx: CSSProperties
// children: ReactNode
// className: string
// color: Colors
// size: Sizes
// shadow: Shadows
// spacing: Spacing
// outline: boolean
interface BaseCardProps extends BaseComponentProps {
  hidden: boolean
  isLink: boolean
  to?: string
}

interface CardProps extends BaseCardProps {
  content: Partial<CardContent>
  local?: boolean
}

interface HoverTransition {
  whileHover: { y: number; borderColor: string }
}

interface HoverableCardProps extends Omit<BaseCardProps, "isLink" | "to"> {
  transition?: HoverTransition
}

interface CardContent {
  title: string
  subTitle: string
  contentConfig: VariantDetail
}

export type { BaseCardProps, CardProps, HoverableCardProps, HoverTransition }
