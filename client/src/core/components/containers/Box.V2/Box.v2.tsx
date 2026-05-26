import type { ReactNode } from "react"
import setTheme from "@/core/lib/theme.old/setTheme"
import translateTheme from "@/core/lib/theme.old/translateTheme"
import type { ContainerTheme, WrapperTheme } from "@/core/lib/theme.old/types"

interface BoxProps {
  children: ReactNode

  opts: ContainerTheme | WrapperTheme
}

export default function Box({ opts, children }: BoxProps) {
  const theme = setTheme(opts)
  const { cn } = translateTheme(theme)

  return <div className={`${cn}`}>{children}</div>
}
