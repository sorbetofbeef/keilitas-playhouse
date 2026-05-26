import type {
  Align,
  BaseVarients,
  Borders,
  ExtendedVarients,
  Flow,
  GhostVarient,
  Justify,
  OutlineVarient,
  OverlayVarient,
  PositionOpts,
  Positions,
  Shapes,
  Spacing,
  SpacingName,
  SpacingValue,
  TextDecorations,
  Transitions,
  ZIndex,
} from "@/core/types"
import type { CSSProperties } from "react"

export interface ThemeProps {
  textAlign: Align
  border: Borders
  shape: Shapes
  align: Align
  flow: Flow
  spacing: Partial<Spacing>
  position: Positions
  placement: PositionOpts
  zIndex: ZIndex
  justify: Justify
  shadow:
    | GhostVarient
    | ExtendedVarients
    | BaseVarients
    | OutlineVarient
    | OverlayVarient
  stroke:
    | GhostVarient
    | ExtendedVarients
    | BaseVarients
    | OutlineVarient
    | OverlayVarient
  fg:
    | GhostVarient
    | ExtendedVarients
    | BaseVarients
    | OutlineVarient
    | OverlayVarient
  bg:
    | GhostVarient
    | ExtendedVarients
    | BaseVarients
    | OutlineVarient
    | OverlayVarient
  decorations: Array<TextDecorations>
  styles: CSSProperties
  className: string
}

export function setProps({
  position,
  placement,
  flow,
  align,
  spacing,
  justify,
  bg,
  fg,
  textAlign,
  decorations,
  stroke,
  border,
  shape,
  shadow,
  zIndex,
  styles,
  className,
}: Partial<ThemeProps>) {
  let sx = {} as CSSProperties
  const classes = [] as Array<string>

  if (position && placement) {
    sx = { position, ...placement }
  }

  const spacings: Record<SpacingName, Record<SpacingValue, string>> = {
    pX: {
      10: "px-2 sm:px-15",
      8: "px-2 sm:px-12",
      6: "px-2 sm:px-9",
      4: "px-1 sm:px-6",
      2: "px-1 sm:px-3",
      0: "px-0 sm:px-1",
      auto: "px-auto",
    },
    pY: {
      10: "py-2 sm:py-5",
      8: "py-2 sm:py-4",
      6: "py-2 sm:py-3",
      4: "py-1 sm:py-2",
      2: "py-1 sm:py-1",
      0: "py-0 sm:py-0.5",
      auto: "py-auto",
    },
    mX: {
      10: "mx-2 sm:mx-15",
      8: "mx-2 sm:mx-12",
      6: "mx-2 sm:mx-9",
      4: "mx-1 sm:mx-6",
      2: "mx-1 sm:mx-3",
      0: "mx-0 sm:mx-1",
      auto: "mx-auto",
    },
    mY: {
      10: "my-2 sm:my-5",
      8: "my-2 sm:my-4",
      6: "my-2 sm:my-3",
      4: "my-1 sm:my-2",
      2: "my-1 sm:my-1",
      0: "my-0 sm:my-0.5",
      auto: "my-auto",
    },
    gapX: {
      10: "gap-x-2 sm:gap-x-15",
      8: "gap-x-2 sm:gap-x-12",
      6: "gap-x-2 sm:gap-x-9",
      4: "gap-x-1 sm:gap-x-6",
      2: "gap-x-1 sm:gap-x-3",
      0: "gap-x-0 sm:gap-x-1",
      auto: "gap-x-auto",
    },
    gapY: {
      10: "gap-y-2 sm:gap-y-5",
      8: "gap-y-2 sm:gap-y-4",
      6: "gap-y-2 sm:gap-y-3",
      4: "gap-y-1 sm:gap-y-2",
      2: "gap-y-1 sm:gap-y-1",
      0: "gap-y-0 sm:gap-y-0.5",
      auto: "gap-y-auto",
    },
    insetX: {
      10: "inset-x-2 sm:inset-x-15",
      8: "inset-x-2 sm:inset-x-12",
      6: "inset-x-2 sm:inset-x-9",
      4: "inset-x-1 sm:inset-x-6",
      2: "inset-x-1 sm:inset-x-3",
      0: "inset-x-0 sm:inset-x-1",
      auto: "inset-x-auto",
    },
    insetY: {
      10: "inset-y-2 sm:inset-y-5",
      8: "inset-y-2 sm:inset-y-4",
      6: "inset-y-2 sm:inset-y-3",
      4: "inset-y-1 sm:inset-y-2",
      2: "inset-y-1 sm:inset-y-1",
      0: "inset-y-0 sm:inset-y-0.5",
      auto: "inset-y-auto",
    },
  }

  if (spacing) {
    Object.entries(spacing).forEach(([k, v]) => {
      if (v) {
        const key = k as SpacingName
        classes.push(spacings[key][v])
      }
    })
  }

  const flows = {
    col: "sm:flex-col",
    row: "sm:flex-row sm:flex-wrap",
  }

  if (flow) {
    classes.push(flows[flow])
  }

  const textAlignment = {
    start: "text-start",
    center: "mx-auto text-center",
    end: "text-end",
    stretch: "text-center",
  }

  if (textAlign) {
    classes.push(textAlignment[textAlign])
  }

  const alignment = {
    start: "sm:items-start",
    stretch: "sm:items-stretch",
    center: "sm:items-center",
    end: "sm:items-end",
  }

  if (align) {
    classes.push(alignment[align])
  }

  const justification = {
    start: "sm:justify-start",
    center: "sm:justify-center",
    evenly: "sm:justify-evenly",
    between: "sm:justify-between",
    end: "sm:justify-end",
  }

  if (justify) {
    classes.push(justification[justify])
  }

  const bgVarients = {
    transparent: "from-transparent to-transparanent",
    outline: "from-primary to-primary",
    primary: "from-from-primary to-to-primary",
    secondary: "from-from-secondary to-to-secondary",
    brand: "from-brand-400 to-brand",
    overlay: "from-on-secondary/60 to-on-secondary/60",
    success: "from-from-success to-to-success",
    error: "from-from-error to-to-error",
  }

  if (bg) {
    classes.push(bgVarients[bg])
  }

  const brandBGVarients = {
    light: "from-brand-50 to-brand-100",
    default: "from-brand-500 to-brand-600",
    dark: "from-brand-700 to-brand-800",
  }

  const fgVarients = {
    transparent: "text-fg decoration-brand",
    outline: "text-fg decoration-fg",
    primary: "text-fg decoration-brand",
    secondary: "text-fg-alt decoration-fg-alt",
    brand: "text-fg-alt decoration-fg-alt",
    error: "text-error-fg decoration-error",
    success: "text-success-fg decoration-success",
    overlay: "text-fg-alt decoration-fg-alt",
  }

  if (fg) {
    classes.push(fgVarients[fg])
  } else {
    classes.push(fgVarients[bg ?? "primary"])
  }

  const rings = {
    transparent: "ring-0",
    overlay: "ring-0",
    outline: "ring-1 ring-fg",
    primary: "ring-1 ring-border-brand",
    secondary: "ring-1 ring-border-secondary",
    brand: "ring-1 ring-border-border-primary",
    success: "ring-1 ring-border-success",
    error: "ring-1 ring-border-error",
  }

  const borders = {
    transparent: "border-0",
    overlay: "border-0",
    outline: "border-2 border-fg",
    primary: "border-2 border-border-brand",
    secondary: "border-2 border-secondary",
    brand: "border-2 border-border-primary",
    success: "border-2 border-border-success",
    error: "border-2 border-border-error",
  }

  const outlines = {
    transparent: "outline-0",
    overlay: "outline-0",
    outline: "outline-1 outline-fg",
    primary: "outline-1 outline-border-brand",
    secondary: "outline-1 outline-border-secondary",
    brand: "outline-1 outline-border-primary",
    success: "outline-1 outline-border-success",
    error: "outline-1 outline-border-error",
  }

  switch (border) {
    case "border":
      classes.push(borders[bg ?? "transparent"])
      break
    case "outline":
      classes.push(outlines[bg ?? "transparent"])
      break
    case "ring":
      classes.push(rings[bg ?? "transparent"])
      break
    case "none":
      classes.push(rings["transparent"])
      break

    default:
      classes.push(rings["transparent"])
      break
  }

  const radius = {
    rounded: {
      borderRadius: "0.5rem",
    },
    circle: {
      borderRadius: "100%",
    },
    square: {
      borderRadius: "0.1rem",
    },
    none: {
      borderRadius: 0,
    },
  }

  if (shape) {
    sx = { ...sx, ...radius[shape] }
  }

  const shadows = {
    outline: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-primary/50",
    },
    primary: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-primary/50",
    },
    secondary: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-secondary/50",
    },
    brand: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-brand/50",
    },
    success: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-success/50",
    },
    error: {
      sx: { boxShadow: "inset 0 2px 4px rgb(0, 0, 0/.50)" },
      cx: "shadow-md shadow-shadow-error/50",
    },
    overlay: {
      sx: { boxShadow: "" },
      cx: "shadow-none",
    },
    transparent: {
      sx: { boxShadow: "" },
      cx: "shadow-none",
    },
  }

  if (shadow) {
    classes.push(shadows[shadow].cx)
    sx = { ...sx, ...shadows[shadow].sx }
  }

  const strokeVarients = {
    transparent: "stroke-fg",
    overlay: "stroke-fg-alt",
    outline: "stroke-fg",
    primary: "stroke-fg",
    secondary: "stroke-fg-alt",
    brand: "stroke-fg-alt",
    success: "stroke-success-dark",
    error: "stroke-success-dark",
  }

  if (stroke) {
    classes.push(strokeVarients[stroke])
  }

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

  if (decorations) {
    for (const decor of decorations) {
      classes.push(textDecoration[decor])
    }
  }

  if (zIndex) {
    classes.push(zIndex)
  }

  if (styles) {
    sx = { ...sx, ...styles }
  }

  if (className) {
    classes.push(className)
  }

  console.log("SX: ", sx)
  console.log("CX: ", classes.join(" "))

  return {
    sx,
    cx: classes.join(" "),
  }
}

export const setTransition = (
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
