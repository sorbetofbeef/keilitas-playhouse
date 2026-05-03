import type { ReactNode } from "react"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import type { CoreTheme } from "@/core/lib/theme/types"
import { CardWapper } from "./CardWapper"
import { CardProvider } from "./context/CardContext"

export default function CardV2(props: {
  children: (theme: CoreTheme) => ReactNode
  customTheme?: Partial<CardTheme>
  isExpanded?: boolean
}) {
  const { children, customTheme, isExpanded } = props
  return (
    <CardProvider
      themeOpts={customTheme}
      isExpanded={isExpanded ?? false}
    >
      <CardWapper>{(theme) => children(theme)}</CardWapper>
    </CardProvider>
  )
}
