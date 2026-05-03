import type { ReactNode } from "react"
import { useTheme } from "@/core/context/ThemeContext"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import type { CoreTheme } from "@/core/lib/theme/types"
import Box from "../../containers/Box.V2/Box.v2"

export function CardContainer(props: {
  children: (theme: CoreTheme) => ReactNode
  themeOpts: CoreTheme
}) {
  const { children, themeOpts } = props
  const { container } = themeOpts
  return <Box opts={{ ...container }}>{children(themeOpts)}</Box>
}
