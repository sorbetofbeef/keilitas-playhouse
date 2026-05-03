import type { ReactNode } from "react"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import setTheme from "@/core/lib/theme/setTheme"
import type { ThemeOpts } from "@/core/lib/theme/theme"
import translateTheme from "@/core/lib/theme/translateTheme"
import type { CoreTheme } from "@/core/lib/theme/types"

export const CardHeader = ({
  theme,
  children,
}: {
  children: (theme: Partial<ThemeOpts>) => ReactNode
  theme: CoreTheme
}) => {
  const { header } = theme
  const t = setTheme(header)
  const { cn } = translateTheme(t)

  return <div className={`${cn}`}>{children(header)}</div>
}
