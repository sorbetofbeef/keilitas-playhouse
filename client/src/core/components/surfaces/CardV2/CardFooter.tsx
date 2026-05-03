import type { ReactNode } from "react"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import setTheme from "@/core/lib/theme/setTheme"
import type { ThemeOpts } from "@/core/lib/theme/theme"
import type { CoreTheme } from "@/core/lib/theme/types"
import { Box } from "../../containers/Box"

export const CardFooter = ({
  theme,
  children,
}: {
  children: (theme: Partial<ThemeOpts>) => ReactNode
  theme: CoreTheme
}) => {
  const { footer } = theme
  const t = setTheme(footer)
  const { cn } = t

  return <div className={`${cn}`}>{children(footer)}</div>
}
