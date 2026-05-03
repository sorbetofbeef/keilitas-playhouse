import type { Align, BaseComponentProps, Sizes } from "../../types"

type HeaderType = "banner" | "title" | "bubble"

interface SectionHeader {
  text: string
  align: Align
  size: Sizes
  type?: HeaderType
}

// BaseComponentProps
// sx: CSSProperties
// children: ReactNode
// className: string
// color: Colors
// size: Sizes
// shadow: Shadows
// spacing: Spacing
// outline: boolean
interface SectionProps extends BaseComponentProps {
  header: SectionHeader
}

export type { HeaderType, SectionHeader, SectionProps }
