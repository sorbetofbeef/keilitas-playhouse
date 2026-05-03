import { motion } from "motion/react"
import type { ReactNode } from "react"
import { useTheme } from "@/core/context/ThemeContext"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import setTheme from "@/core/lib/theme/setTheme"
import translateTheme from "@/core/lib/theme/translateTheme"
import type { CoreTheme } from "@/core/lib/theme/types"
import Card from "./Card"
import { CardContainer } from "./CardContainer"
import { useCardContext } from "./context/CardContext"

export function CardWapper({
  children,
}: {
  children: (theme: CoreTheme) => ReactNode
}) {
  const { themeOpts } = useTheme()
  const opts = themeOpts.wrapper

  const theme = setTheme(opts)
  const { cn } = translateTheme(theme)

  return (
    <motion.div
      className={`flex flex-col flex-1 justify-center items-center max-w-max max-h-max ${cn}`}
    >
      <Card>
        {(theme: CoreTheme) => (
          <CardContainer themeOpts={theme}>{children}</CardContainer>
        )}
      </Card>
    </motion.div>
  )
}
