import type { ReactNode } from "react"
import { useTheme } from "@/core/context/ThemeContext"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import setTheme from "@/core/lib/theme/setTheme"
import translateTheme from "@/core/lib/theme/translateTheme"
import type { CoreTheme } from "@/core/lib/theme/types"
import { useCardContext } from "./context/CardContext"

export default function Card({
  children,
}: {
  children: (themeOpts: CoreTheme) => ReactNode
}) {
  const { themeOpts } = useTheme()
  const theme = setTheme(themeOpts.surface)
  const { cn, sx } = translateTheme(theme)

  return (
    <div
      style={{ ...sx }}
      className={`flex flex-1 bg-linear-90 ${cn}`}
    >
      {children(themeOpts)}
    </div>
  )
}
