import type { ReactNode } from "react"
import setTheme from "@/core/lib/theme/setTheme"
import translateTheme from "@/core/lib/theme/translateTheme"
import type { ContainerTheme, WrapperTheme } from "@/core/lib/theme/types"

interface BoxProps {
  children: ReactNode

  opts: ContainerTheme | WrapperTheme
}

export default function Box({ opts, children }: BoxProps) {
  const theme = setTheme(opts)
  const { cn } = translateTheme(theme)

  return <div className={`${cn}`}>{children}</div>
}
