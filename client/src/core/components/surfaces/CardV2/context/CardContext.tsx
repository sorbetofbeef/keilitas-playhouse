import {
  createContext,
  type ReactNode,
  use,
  useCallback,
  useMemo,
  useState,
} from "react"
import type { CardTheme } from "@/core/lib/theme/models/themes"
import {
  headingSizeMap,
  subHeadingSizeMap,
  textSizeMap,
} from "@/core/lib/theme/util"

interface CardContextType {
  themeOpts: CardTheme
  expanded?: boolean
  link?: false | { to: string; viewTransition: boolean }
  openExpanded?: () => void
  closeExpanded?: () => void
}

// const defaultOpts: CardTheme = {
//   wrapper: {
//     transition: ["slideUp"],
//     animate: ["hover", "scale", 2, 2],
//     position: ["static", {}],
//   },
//   container: {
//     justify: ["center"],
//     align: ["stretch"],
//     flow: ["col"],
//     gap: [2],
//   },
//   surface: {
//     colorScheme: ["primary"],
//     borders: ["primary", "border", 2],
//     shadows: ["primary", 2],
//     shape: ["square"],
//     size: [
//       {
//         xl: "w-full h-200 sm:max-w-xl xl:max-w-2xl",
//         lg: "w-full h-180 sm:max-w-lg xl:max-w-xl",
//         md: "w-full h-160 sm:max-w-md xl:max-w-lg",
//         sm: "w-1/2 h-140 sm:max-w-sm xl:max-w-md",
//         xs: "w-1/2 h-100 sm:max-w-xs xl:max-w-sm",
//       },
//       "md",
//     ],
//     padding: [0],
//   },
//   header: {
//     text: [headingSizeMap, "primary", "xl", ["ul", "bl"]],
//     align: ["center"],
//     padding: [4],
//     flow: ["row"],
//     justify: ["end"],
//   },
//   content: {
//     text: [textSizeMap, "primary", "md", []],
//     align: ["stretch"],
//     padding: [0],
//     flow: ["col"],
//     justify: ["center"],
//     image: [
//       {
//         xl: "w-full h-1/2 sm:basis-10/12",
//         lg: "w-full h-1/2 sm:basis-9/12",
//         md: "w-full h-1/2 sm:basis-8/12",
//         sm: "w-full h-1/2 sm:basis-7/12",
//         xs: "w-full h-1/2 sm:basis-6/12",
//       },
//       "sm",
//       "square",
//     ],
//   },
//   footer: {
//     text: [subHeadingSizeMap, "primary", "md", []],
//     align: ["center"],
//     padding: [2],
//     flow: ["row"],
//     justify: ["between"],
//   },
// }

const defaultContext: CardContextType = {
  themeOpts: {} as CardTheme,
}

export const CardContext = createContext(defaultContext)

export const useCardContext = () => {
  const context = use(CardContext)
  if (!context) {
    throw new Error("useCardContext must be used inside CardProvider")
  }
  return context
}

interface ContextOptions {
  children: ReactNode
  isExpanded: boolean
  themeOpts?: Partial<CardTheme>
  link?: { to: string; viewTransition: boolean }
}

export function CardProvider(props: ContextOptions) {
  const { isExpanded, link, children } = props
  const [expanded, setExpanded] = useState(false)

  const openExpanded = useCallback(() => {
    setExpanded(true)
  }, [])

  const closeExpanded = useCallback(() => {
    setExpanded(false)
  }, [])

  const values = useMemo(
    () =>
      ({
        link: link,
        themeOpts: {},
        expanded: isExpanded ? expanded : undefined,
        openExpanded: isExpanded ? openExpanded : undefined,
        closeExpanded: isExpanded ? closeExpanded : undefined,
      }) as CardContextType,
    [link, isExpanded, expanded, closeExpanded, openExpanded],
  )

  return <CardContext value={values}>{children}</CardContext>
}
