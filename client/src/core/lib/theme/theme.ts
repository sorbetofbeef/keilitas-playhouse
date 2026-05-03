import {
  type Activations,
  type Align,
  type Animations,
  type BaseVarients,
  type BorderSizes,
  type Borders,
  type Durations,
  type Elevations,
  type ExtendedVarients,
  type Flow,
  type GhostVarient,
  getVarientType,
  type Justify,
  type OverlayVarient,
  type PositionOpts,
  type Positions,
  type Shapes,
  type Sizes,
  type Spacing,
  type Steps,
  type TextDecorations,
  type TextSizes,
  type Transitions,
  VarientNames,
  type ZIndex,
} from "@/core/types"
import type { Varients } from "./types"

export interface ThemeOpts {
  [k: string]:
    | [
        | Array<TextDecorations>
        | Align
        | Varients
        | Flow
        | Justify
        | Positions
        | Shapes
        | Spacing
        | ZIndex
        | Transitions,
      ]
    | [
        (
          | Varients
          | Record<Sizes, string>
          | Record<TextSizes, string>
          | Positions
        ),
        PositionOpts | Sizes | Borders | TextSizes | Elevations,
      ]
    | [Record<Sizes, string> | Varients, Sizes | Borders, Shapes | BorderSizes]
    | [Activations, Varients | Animations, Steps, Durations]
    | undefined
  position?: [Positions, PositionOpts]
  animate?: [Activations, Animations, Steps, Durations]
  transition?: [Transitions]

  align?: [Align]
  flow?: [Flow]
  gap?: [Spacing]
  justify?: [Justify]

  borders?: [Varients, Borders, BorderSizes]
  colorScheme?: [Varients]
  padding?: [Spacing]
  shadows?: [Varients, Elevations]
  shape?: [Shapes]
  size?: [Record<Sizes, string>, Sizes]

  textColor?: [Varients]
  textDecorations?: [Array<TextDecorations>]
  textSize?: [Record<TextSizes, string>, TextSizes]
  z?: [ZIndex]
}

export interface ThemeConfig {
  [k: string]:
    | string
    | Record<Positions, PositionOpts>
    | Record<string, Record<string, number>>
    | { [k: string]: { [k: string]: [Steps, Durations] } }
    | { colorScheme: string; border: string }
    | { colorScheme: string; elevation: string }
    | { colorScheme: string; textSize: string; textDecorations: string }
    | { size: string; shape: { borderRadius: string } }
    | { borderRadius: string }
    | undefined

  animate?: { [k: string]: { [k: string]: [Steps, Durations] } }
  position?: Record<Positions, PositionOpts>
  transition?: Record<string, Record<string, number>>

  align?: string
  flow?: string
  gap?: string
  justify?: string

  borders?: { colorScheme: string; border: string }
  colorScheme?: string
  padding?: string
  shadows?: { colorScheme: string; elevation: string }
  shape?: { borderRadius: string }
  size?: string

  text?: { colorScheme: string; textSize: string; textDecorations: string }
}

type JustifyConfig = Record<Justify, string>
type AlignConfig = Record<Align, string>
type ColorScheme = Record<BaseVarients, string>
type ExtendedColorScheme = Record<ExtendedVarients, string>
type GhostColorScheme = Record<GhostVarient, string>
type OverlayColorScheme = Record<OverlayVarient, string>
type ElevationConfig = Record<Elevations, string>
type ShadowConfig = Record<BaseVarients | GhostVarient, string>
type ExtendedShadowConfig = Record<ExtendedVarients, string>
type GapConfig = Record<Spacing, string>
type PaddingConfig = Record<Spacing, string>
type BorderConfig = Record<Borders, Record<BorderSizes, string>>
type BorderVarientConfig = Record<
  BaseVarients | GhostVarient,
  Record<Borders, string>
>
type ZIndexConfig = Record<ZIndex, string>
type ExtendedBorderVarientConfig = Record<
  ExtendedVarients,
  Record<Borders, string>
>
type FlowConfig = Record<Flow, string>
type ShapeConfig = Record<Shapes, string>

const setShape = (shape?: Shapes) => {
  const shapes: ShapeConfig = {
    circle: "100%",
    rounded: "2rem",
    square: "0.5rem",
    none: "",
  }

  return { borderRadius: shapes[shape ?? "rounded"] }
}

const setPosition = (position?: Positions, opts?: PositionOpts) => {
  return { [position ?? "static"]: opts ?? ({} as PositionOpts) }
}

const setPadding = (padding?: Spacing) => {
  const paddingConfig: PaddingConfig = {
    0: "px-1 py-0",
    2: "px-5 py-4",
    4: "px-4 py-5 lg:px-8 lg:py-10",
    6: "px-6 py-8 lg:px-12 lg:py-15",
    8: "px-8 py-11 lg:px-16 lg:py-20",
    10: "px-10 py-14 lg:px-20 lg:py-25",
  }

  return paddingConfig[padding ?? 2]
}
const setTextColor = (varient?: Varients) => {
  const colorScheme: ColorScheme = {
    outline: "text-fg",
    primary: "text-fg",
    secondary: "text-fg-light",
  }

  const extendedColorScheme: ExtendedColorScheme = {
    success: "text-success-fg",
    error: "text-error-fg",
  }

  const ghostColorScheme: GhostColorScheme = {
    transparent: "text-fg",
  }

  const overlayColorScheme: OverlayColorScheme = {
    overlay: "text-fg-light",
  }

  const type = getVarientType(varient ?? "primary")
  if (type) {
    switch (type) {
      case VarientNames.BASE:
        return colorScheme[varient as BaseVarients]

      case VarientNames.EXTENDED:
        return extendedColorScheme[varient as ExtendedVarients]

      case VarientNames.OVERLAY:
        return overlayColorScheme[varient as OverlayVarient]

      case VarientNames.GHOST:
        return ghostColorScheme[varient as GhostVarient]
      default:
        return colorScheme.primary
    }
  } else {
    return colorScheme.primary
  }
}

const setTextDecorations = (decorations?: Array<TextDecorations>) => {
  const textDecoration = {
    it: "italic",
    ul: "underline",
    ol: "overline",
    st: "strikethrough",
    bl: "font-black",
    eb: "font-extrabold",
    bd: "font-bold",
    sb: "semibold",
  }

  const dClass = []

  for (const decor of decorations ?? []) {
    dClass.push(textDecoration[decor])
  }

  return dClass.length > 1 ? dClass.join(" ") : dClass[0]
}

const setTextSize = (sizeMap: Record<TextSizes, string>, size?: TextSizes) => {
  return sizeMap[size ?? "md"]
}

const setGap = (gap?: Spacing) => {
  const gapConfig: GapConfig = {
    0: "gap-x-0 gap-y-1",
    2: "gap-x-4 gap-y-5",
    4: "gap-x-4 gap-y-5 lg:gap-x-8 lg:gap-y-10",
    6: "gap-x-6 gap-y-8 lg:gap-x-12 lg:gap-y-15",
    8: "gap-x-8 gap-y-11 lg:gap-x-16 lg:gap-y-20",
    10: "gap-x-10 gap-y-14 lg:gap-x-20 lg:gap-y-25",
  }

  return gapConfig[gap ?? 2]
}

const setJustification = (justify?: Justify) => {
  const justifications: JustifyConfig = {
    start: "justify-evenly sm:justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-evenly sm:justify-between",
    evenly: "justify-evenly sm:justify-evenly",
  }
  return justifications[justify ?? "center"]
}

const setFlow = (flow?: Flow) => {
  const flows: FlowConfig = {
    row: "flex flex-col sm:flex-row sm:flex-wrap",
    col: "flex flex-col",
  }

  return flows[flow ?? "col"]
}

const setAlignment = (align?: Align) => {
  const alignments: AlignConfig = {
    start: "justify-evenly items-start",
    center: "justify-evenly items-start",
    end: "justify-evenly items-start",
    stretch: "justify-evenly items-start",
  }
  return alignments[align ?? "center"]
}

const setColorScheme = (
  varient:
    | BaseVarients
    | ExtendedVarients
    | OverlayVarient
    | GhostVarient = "primary",
) => {
  const type = getVarientType(varient)

  const colorScheme: ColorScheme = {
    outline: "from-surface-from to-surface-to",
    primary: "from-surface to-on-primary",
    secondary: "from-on-secondary to-secondary",
  }
  const extendedColorScheme: ExtendedColorScheme = {
    success: "from-surface to-on-success",
    error: "from-surface to-on-error",
  }
  const ghostColorScheme: GhostColorScheme = {
    transparent: "from-transparent to-transparent",
  }

  const overlayColorScheme: OverlayColorScheme = {
    overlay: "from-neutral-dark/60 to-neutral-dark/60",
  }

  let palette: string = ""
  if (type) {
    switch (type) {
      case VarientNames.BASE:
        palette = colorScheme[varient as BaseVarients]
        break

      case VarientNames.EXTENDED:
        palette = extendedColorScheme[varient as ExtendedVarients]
        break

      case VarientNames.OVERLAY:
        palette = overlayColorScheme[varient as OverlayVarient]
        break

      case VarientNames.GHOST:
        palette = ghostColorScheme[varient as GhostVarient]
        break
      default:
        palette = colorScheme.outline
        break
    }
  } else {
    palette = colorScheme.outline
  }
  return palette
}

const setShadows = (varient?: Varients, elevation?: Elevations) => {
  const type = getVarientType(varient ?? "outline")

  const elevations: ElevationConfig = {
    6: "shadow-2xl",
    4: "shadow-lg",
    2: "shadow-sm",
    inset: "inset-shadow-sm",
    flat: "shadows-none",
  }

  const shadows: ShadowConfig = {
    primary: "shadow-primary-shadow/80",
    secondary: "shadow-secondary-shadow/80",
    outline: "shadow-none",
    transparent: "shadow-none",
  }

  const extendedShadows: ExtendedShadowConfig = {
    error: "shadow-error-shadow/80",
    success: "shadow-success-shadow/80",
  }

  let colors = ""
  if (type) {
    switch (type) {
      case VarientNames.BASE:
        colors = shadows[varient as BaseVarients]
        break

      case VarientNames.EXTENDED:
        colors = extendedShadows[varient as ExtendedVarients]
        break

      case VarientNames.OVERLAY:
        colors = shadows.transparent
        break

      case VarientNames.GHOST:
        colors = shadows.transparent
        break
      default:
        colors = shadows.primary
        break
    }
  }
  return {
    colorScheme: colors,
    elevation: elevations[elevation ?? 2],
  }
}

const setBorders = (varient?: Varients, type?: Borders, size?: BorderSizes) => {
  const t = getVarientType(varient ?? "outline")
  const borders: BorderVarientConfig = {
    primary: {
      ring: "ring-primary",
      border: "border-primary",
      outline: "outline-primary",
      none: "",
    },
    secondary: {
      ring: "ring-secondary",
      border: "border-secondary",
      outline: "outline-secondary",
      none: "",
    },
    outline: {
      ring: "ring-neutral-dark",
      border: "border-neutral-dark",
      outline: "outline-neutral-dark",
      none: "",
    },
    transparent: {
      ring: "ring-0",
      outline: "outline-0",
      border: "border-0",
      none: "",
    },
  }

  const extendedBorders: ExtendedBorderVarientConfig = {
    success: {
      ring: "ring-success/60",
      border: "border-success/60",
      outline: "outline-success/60",
      none: "",
    },
    error: {
      ring: "ring-error/60",
      border: "border-error/60",
      outline: "outline-error/60",
      none: "",
    },
  }

  const borderTypes: BorderConfig = {
    outline: {
      1: "outline-1",
      2: "outline-2",
      4: "outline-4",
    },
    ring: {
      1: "ring-1",
      2: "ring-2",
      4: "ring-4",
    },
    border: {
      1: "border-1",
      2: "border-2",
      4: "border-4",
    },
    none: {
      1: "border-0 ring-0 outline-0 ",
      2: "border-0 ring-0 outline-0 ",
      4: "border-0 ring-0 outline-0 ",
    },
  }
  let colors = ""
  if (t) {
    switch (t) {
      case VarientNames.BASE:
        colors = borders[varient as BaseVarients][type ?? "border"]
        break

      case VarientNames.EXTENDED:
        colors = extendedBorders[varient as ExtendedVarients][type ?? "border"]
        break

      case VarientNames.OVERLAY:
        colors = borders.transparent.none
        break

      case VarientNames.GHOST:
        colors = borders.transparent.none
        break
      default:
        colors = borders.outline.border
        break
    }
  }
  const border = borderTypes[type ?? "border"][size ?? 2]
  return {
    colorScheme: colors,
    border,
  }
}
const setSize = (sizeMap: Record<Sizes, string>, size?: Sizes) => {
  return sizeMap[size ?? "md"]
}

const setTransition = (
  transition?: Transitions,
): Record<string, Record<string, number>> =>
  ({
    slideUp: {
      initial: { opacity: 0, y: 100 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -100 },
    },
    slideDown: {
      initial: { opacity: 0, y: -100 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 100 },
    },
    slideLeft: {
      initial: { opacity: 0, x: 100 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -100 },
    },
    slideRight: {
      initial: {
        opacity: 0,
        x: -100,
      },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 100 },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    scale: {
      initial: {
        opacity: 0,
        scale: 0.3,
      },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.3 },
    },
    none: null as unknown as Record<string, Record<string, number>>,
  })[transition ?? "slideUp"]

const setAnimation = (
  activation?: Activations,
  animation?: Animations,
  step?: Steps,
  duration?: Durations,
): { [k: string]: { [k: string]: [2 | 4 | 6 | 10, 0 | 2 | 4 | 6] } } => {
  const k1 = activation ?? ("hover" as Activations)
  const k2 = animation ?? ("scale" as Animations)
  const v1 = step ?? (2 as Steps)
  const v2 = duration ?? (2 as Durations)
  const values = {
    none: {},
    hover: {
      scale: [v1, v2],
      bounce: [v1, v2],
      wiggle: [v1, v2],
      press: [v1, v2],
      spin: [v1, v2],
      underline: [v1, v2],
    },
    tap: {
      scale: [v1, v2],
      bounce: [v1, v2],
      wiggle: [v1, v2],
      press: [v1, v2],
      spin: [v1, v2],
      underline: [v1, v2],
    },
    focus: {
      scale: [v1, v2],
      bounce: [v1, v2],
      wiggle: [v1, v2],
      press: [v1, v2],
      spin: [v1, v2],
      underline: [v1, v2],
    },
    blur: {
      scale: [v1, v2],
      bounce: [v1, v2],
      wiggle: [v1, v2],
      press: [v1, v2],
      spin: [v1, v2],
      underline: [v1, v2],
    },
    mount: {
      scale: [v1, v2],
      bounce: [v1, v2],
      wiggle: [v1, v2],
      press: [v1, v2],
      spin: [v1, v2],
      underline: [v1, v2],
    },
  }[k1][k2]
  return { [k1]: { [k2]: values as [Steps, Durations] } }
}

const setZIndex = (index?: ZIndex) =>
  (
    ({
      "100": "z-100",
      "200": "z-200",
      "300": "z-300",
      "400": "z-400",
      "500": "z-500",
      "600": "z-600",
      "700": "z-700",
      "800": "z-800",
      "900": "z-900",
      "1100": "z-1100",
      "1200": "z-1200",
      "1300": "z-1300",
      "1400": "z-1400",
      "1500": "z-1500",
      "1600": "z-1600",
      "1700": "z-1700",
      "1800": "z-1800",
      "1900": "z-1900",
      "2000": "z-2000",
      "2100": "z-2100",
      "2200": "z-2200",
      "2300": "z-2300",
      "2400": "z-2400",
      "2500": "z-2500",
      "2600": "z-2600",
      "2700": "z-2700",
      "2800": "z-2800",
      "2900": "z-2900",
      "3000": "z-3000",
    }) as ZIndexConfig
  )[index ?? "100"]

export {
  setAlignment,
  setAnimation,
  setBorders,
  setColorScheme,
  setFlow,
  setGap,
  setJustification,
  setPadding,
  setPosition,
  setShadows,
  setShape,
  setSize,
  setTextColor,
  setTextDecorations,
  setTextSize,
  setTransition,
  setZIndex,
}
