import type { ImageDetail } from "@/models/image"
import type { BaseComponentProps } from "../../types"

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
  content: Partial<ImageContent>
  local?: boolean
}

interface HoverTransition {
  whileHover: { y: number; borderColor: string }
}

interface HoverableCardProps extends Omit<BaseCardProps, "isLink" | "to"> {
  transition?: HoverTransition
}

interface ImageContent {
  title: string
  subTitle: string
  contentConfig: ImageDetail
}

export type { BaseCardProps, CardProps, HoverableCardProps, HoverTransition }
